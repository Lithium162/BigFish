"""从策划工作簿只读导出，使用 Python 3 标准库。"""
import json
import posixpath
import re
import sys
import webbrowser
import zipfile
from http.client import HTTPConnection
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parent
LOCAL_PLAN = ROOT / "策划目录.txt"
PLAN = Path(LOCAL_PLAN.read_text(encoding="utf-8-sig").strip()) if LOCAL_PLAN.exists() else ROOT / "策划"
BOOK = PLAN / "事件表（周日程版）.xlsx"
REWRITE = PLAN / "事件表（周日程版_重写）.xlsx"
OUTPUT = ROOT / "data.js"
COSTS = ["精力", "Token"]
STATS = "精力 心情 学业 技术 亲密度 智慧值".split()


def read_tables(path):
    def xml(name):
        return ET.fromstring(z.read(name))

    def rich(element):
        return "".join(t.text or "" for t in element.iterfind(".//{*}t"))

    def value(c):
        v = c.findtext("{*}v", "")
        if c.get("t") == "s":
            return strings[int(v)]
        if c.get("t") == "inlineStr":
            return rich(c)
        return v

    tables = {}
    with zipfile.ZipFile(path) as z:
        strings = [rich(s) for s in xml("xl/sharedStrings.xml")] if "xl/sharedStrings.xml" in z.namelist() else []
        refs = {e.get("Id"): posixpath.normpath(posixpath.join("xl", e.get("Target"))).lstrip("/")
                for e in xml("xl/_rels/workbook.xml.rels")}
        for sheet in xml("xl/workbook.xml").find("{*}sheets"):
            name = sheet.get("name")
            if name not in ("人物表", "会话表", "对话事件表", "浏览器事件表", "日程事件表", "对话表", "选项表"):
                continue
            rid = next(v for k, v in sheet.items() if k.endswith("}id"))
            rows = tables[name] = []
            header = {}
            for r in xml(refs[rid]).find("{*}sheetData"):
                cells = {c.get("r").rstrip("0123456789"): value(c) for c in r}
                if name == "日程事件表" and cells.get("A") == "附加事件ID":
                    rows = tables["附加事件"] = []
                    header = cells
                elif r.get("r") == "1":
                    header = cells
                elif any(cells.values()):
                    rows.append((f"{name} 第 {r.get('r')} 行", {h: cells.get(k, "") for k, h in header.items()}))
    return tables


def load_sources(story=BOOK, rewrite=REWRITE):
    tables = read_tables(story)
    schedule = read_tables(rewrite)
    for name in ("日程事件表", "附加事件"):
        if not schedule.get(name):
            raise ValueError(f"重写版日程事件表缺少{name}数据或表头")
    tables["日程事件表"] = schedule["日程事件表"]
    tables["附加事件"] = schedule["附加事件"]
    tables["事件表"] = tables["对话事件表"] + tables["浏览器事件表"] + [
        (loc, {"事件ID": r["事件ID"], "类型": "日程事件", "起始周": "1", "结束周": "15",
               "会话ID": "", "起始节点": "", "可重复": "是", "权重": "", "触发方式": "主动"})
        for loc, r in tables["日程事件表"]
    ]
    tables["事件表"].sort(key=lambda item: item[1]["事件ID"])
    return tables


def compile_data(tables):
    def check(ok, message, where=None):
        if not ok:
            raise ValueError(f"{where or loc} · {message}")

    def required(key):
        check(row[key].strip(), f"缺少{key}")
        return row[key]

    def number(key, minimum=0):
        v = required(key).strip()
        check(v.isdigit() and int(v) >= minimum, f"{key}需为不小于 {minimum} 的整数")
        return int(v)

    def unique(key, mapping):
        i = number(key, 1)
        check(i not in mapping, f"{key} {i} 重复")
        return i

    def condition(key):
        v = row.get(key, "").strip()
        if v in ("无", "0"):
            return ""
        for segment in re.split(r"[,，和&、]+", v) if v else []:
            match = re.fullmatch(r"(\w+?)\s*(>=|<=|==|=|>|<)\s*(-?\d+)", segment.strip())
            check(match and match[1] in STATS + ["周数", "选项", "事件"], f"{key}格式错误 {segment}")
            if match[1] in ("选项", "事件"):
                check(match[2] in ("=", "=="), f"{key}中的 ID 只能用等号匹配")
        return v

    def amounts(key, names):
        v = row.get(key, "").strip()
        if not v:
            return {}
        if v in ("0", "无"):
            return dict.fromkeys(names, 0)
        if v.startswith("{"):
            values = json.loads(v)
        else:
            values = {}
            for part in re.split("[,，;；、]", v):
                m = re.fullmatch(r"([^\d\s=:：+-]+)\s*[=:：]?\s*([+-]?\d+)", part.strip())
                check(m, f"{key}格式错误 {part}")
                values[m[1]] = int(m[2])
        for k, v in values.items():
            check(k in names and type(v) is int and (key == "获得效果" or v >= 0), f"{key}无效 {k}={v}")
        return values

    people, chats, events, nodes, choices = {}, {}, {}, {}, {}
    for name in ("人物表", "会话表", "事件表", "日程事件表", "附加事件", "对话表", "选项表"):
        if name not in tables:
            raise ValueError(f"找不到工作表 {name}")
    if not tables["事件表"]:
        raise ValueError("事件表 第 2 行 · 缺少事件数据")
    try:
        for loc, row in tables["人物表"]:
            i = unique("人物ID", people)
            people[i] = dict(name=required("人物名称"), role=row["人物类别"])
        for loc, row in tables["会话表"]:
            i = unique("会话ID", chats)
            check(row["类型"] in ("私聊", "群聊"), f"会话 {i} 类型无效")
            chats[i] = dict(name=required("会话昵称"), kind=row["类型"], members=row["成员ID"])
        for loc, row in tables["对话表"]:
            i = number("节点ID")
            sender = number("发送者ID")
            check(sender in people, f"未知发送者 {sender}")
            seq = number("顺序")
            msgs = nodes.setdefault(i, [])
            check(all(m["seq"] != seq for m in msgs), f"节点 {i} 顺序重复")
            msgs.append(dict(loc=loc, seq=seq, sender=sender, text=required("消息内容"),
                             delay=number("延迟ms") if row["延迟ms"] else None, to=row["下一节点"].strip()))
        for loc, row in tables["选项表"]:
            i = unique("选项ID", choices)
            node = number("所属节点")
            check(node in nodes, f"所属节点 {node} 不存在")
            to = required("跳转节点").strip()
            check(to == "END" or (to.isdigit() and int(to) in nodes), f"跳转节点 {to} 不存在")
            choices[i] = dict(id=i, loc=loc, node=node, text=required("回复内容"), to=to,
                              condition=condition("选择条件"), cost=amounts("消耗", COSTS), gain=amounts("获得效果", STATS))
        schedules = {}
        for loc, row in tables["日程事件表"]:
            i = unique("事件ID", schedules)
            loc += f" · 事件 {i}"
            category = required("日程分类")
            check(category == "固定日程", f"非法日程分类 {category}")
            gain = {}
            for stat in STATS[1:]:
                amount = row[stat].strip() or "0"
                check(re.fullmatch(r"[+-]?\d+", amount), f"{stat}需为整数")
                gain[stat] = int(amount)
            schedules[i] = dict(loc=loc, name=required("日程名称"), category=category,
                                unlock=number("解锁事件ID", 1), cost={}, gain=gain)
        extras, extra_ids = {}, set()
        for loc, row in tables["附加事件"]:
            i = unique("附加事件ID", extra_ids)
            extra_ids.add(i)
            check(row["事件分类"] == "随机附加事件", "附加事件分类需为随机附加事件")
            if not row["可触发日程ID"].strip():
                continue
            target = number("可触发日程ID", 1)
            check(target in schedules, f"日程事件表不存在日程 {target}")
            extras.setdefault(target, []).append(dict(
                id=i, name=required("附加事件名称"), scene=required("场景短句"),
                line=required("肥鱼台词"), expression=required("表情名"), affinity=number("亲密度")))
        for loc, row in tables["事件表"]:
            i = unique("事件ID", events)
            loc += f" · 事件 {i}"
            kind = required("类型")
            check(kind in ("Qtalk事件", "日程事件", "浏览器事件"), f"未知类型 {kind}")
            schedule = schedules.get(i)
            if kind == "日程事件":
                check(schedule, f"日程事件表缺少事件 {i}")
            elif schedule:
                check(False, f"{schedule['loc']} 关联的类型应为日程事件")
            chat = start = None
            linked = row["会话ID"] not in ("", "无") or bool(row["起始节点"])
            if schedule and schedule["category"] == "固定日程":
                check(not linked, "固定日程不能关联会话或起始节点，邀请请单列 Qtalk事件")
            if kind == "Qtalk事件" or (schedule and linked):
                chat, start = number("会话ID"), number("起始节点")
                check(chat in chats, f"会话表不存在会话 {chat}")
                check(start in nodes, f"对话表不存在起始节点 {start}")
            # 固定日程按重写版配置，聊天类型取自沿用的会话表。
            subtype = schedule["category"] if schedule else (chats[chat]["kind"] if chat else row["子类型"])
            lo, hi = number("起始周", 1), number("结束周", 1)
            check(hi >= lo, "结束周早于起始周")
            check(row["触发方式"] in ("主动", "随机", "固定"), "触发方式无效")
            check(row["可重复"] in ("是", "否"), "可重复需填写是或否")
            weight = float(row["权重"]) if row["权重"] else None
            check(weight is None or 0 <= weight < float("inf"), "权重无效")
            pre = str(schedule["unlock"]) if schedule else row["前置事件"].strip()
            events[i] = dict(id=i, loc=loc, name=schedule["name"] if schedule else required("事件名称"), chat=chat, start=start,
                             type=kind, subtype=subtype, schedule=schedule,
                             lo=lo, hi=hi, trigger=row["触发方式"], repeat=row["可重复"] == "是",
                             weight=weight, pre="" if pre == "无" else pre, condition=condition("前置条件"),
                             cost=amounts("消耗", COSTS), gain=amounts("获得效果", STATS))
    except (KeyError, ValueError) as error:
        if isinstance(error, ValueError) and str(error).startswith(loc):
            raise
        raise ValueError(f"{loc} · 请核对工作表、列名或数值 {error}") from error

    for i, schedule in schedules.items():
        check(i in events, f"事件表不存在日程事件 {i}", schedule["loc"])
        target = schedule["unlock"]
        check(target in events and events[target]["type"] == "Qtalk事件", f"事件表解锁 ID {target} 无效", schedule["loc"])
    for event in events.values():
        for part in re.split(r"[,，和&、]+", event["pre"]) if event["pre"] else []:
            check(part.strip().isdigit() and int(part) in events, f"无效前置事件 {part}", event["loc"])
    exits = {}
    for i, msgs in nodes.items():
        msgs.sort(key=lambda m: m["seq"])
        for m in msgs[:-1]:
            check(not m["to"], "只有末条消息可跳转", m["loc"])
        tail = msgs[-1]
        to = tail["to"]
        opts = [o for o in choices.values() if o["node"] == i]
        check(not opts or to == "CHOICE", f"节点 {i} 未指向其选项", opts[0]["loc"] if opts else tail["loc"])
        check(to != "CHOICE" or opts, f"节点 {i} 没有选项", tail["loc"])
        exits[str(i)] = [o["to"] for o in opts] or [to]
        check(to in ("CHOICE", "END") or (to.isdigit() and int(to) in nodes), f"无效下一节点 {to}", tail["loc"])
    reached = {"END"}
    while more := {i for i, targets in exits.items() if any(t in reached for t in targets)} - reached:
        reached.update(more)
    for option in choices.values():
        check(option["to"] in reached, "选项没有通往 END 的出口", option["loc"])
    for i in nodes:
        check(str(i) in reached, f"节点 {i} 无出口", nodes[i][-1]["loc"])
    return dict(extras=extras, people=people, chats=chats, events=list(events.values()), nodes=nodes, choices=list(choices.values()))


def export(path=BOOK, output=OUTPUT, rewrite=REWRITE):
    publish(compile_data(load_sources(path, rewrite)), output)


def publish(data, output):
    temp = output.with_suffix(".tmp")
    temp.write_text("const book = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    temp.replace(output)
    print(f"已导入 {len(data['events'])} 个事件、{sum(bool(e['schedule']) for e in data['events'])} 条日程、{sum(map(len, data['nodes'].values()))} 条消息、{len(data['choices'])} 个选项。")


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Qtalk", "semester")
        super().end_headers()


class Server(ThreadingHTTPServer):
    request_queue_size = 128
    allow_reuse_address = False


def check_service():
    conn = HTTPConnection("127.0.0.1", 17361, timeout=2)
    try:
        conn.request("HEAD", "/index.html")
        if conn.getresponse().getheader("X-Qtalk") != "semester":
            sys.exit("其他程序已占用端口 17361。")
    finally:
        conn.close()


if __name__ == "__main__":
    try:
        export()
    except Exception as error:
        sys.exit(f"导表失败，未替换网页数据。{error}")
    if "--serve" in sys.argv:
        url = "http://127.0.0.1:17361/index.html"
        try:
            server = Server(("127.0.0.1", 17361), lambda *a: Handler(*a, directory=ROOT))
        except OSError:
            check_service()
            server = None
        print(f"普通入口 {url}\n调试入口 {url}?debug=1")
        entry = url + ("?debug=1" if "--debug" in sys.argv else "")
        print(f"启动入口 {entry}", flush=True)
        if "--no-open" not in sys.argv:
            webbrowser.open(entry)
        if server:
            print("关闭此窗口停止服务。")
            server.serve_forever()
