import sys
from pathlib import Path
from tempfile import NamedTemporaryFile
from unittest.mock import patch
from copy import deepcopy

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import build

source = build.read_tables(build.BOOK)
with NamedTemporaryFile(dir=build.ROOT / "tests", suffix=".js", delete=False) as tmp:
    output = Path(tmp.name)
try:
    build.export(output=output)
    before = output.read_bytes()
    assert before == build.OUTPUT.read_bytes()
    build.export(build.ROOT / "策划" / build.BOOK.name, output)
    assert output.read_bytes() == before
    for name, key, bad in [
        ("日程表", "日程分类", "不是日程"),
        ("日程表", "事件ID", "8888"),
        ("日程表", "解锁事件ID", "999"),
        ("日程表", "基础消耗", "精力-1"),
        ("事件表", "事件ID", "3001"),
        ("事件表", "会话ID", "999"),
        ("事件表", "起始节点", "345"),
        ("选项表", "跳转节点", ""),
        ("选项表", "跳转节点", "999"),
        ("选项表", "选择条件", "学业十二"),
        ("选项表", "选择条件", "Token>=1"),
        ("选项表", "消耗", "资金30"),
        ("选项表", "获得效果", "Token+10"),
        ("对话表", "发送者ID", "666"),
    ]:
        t = deepcopy(source)
        loc, row = t[name][1 if name=="事件表" and key=="事件ID" else 0]
        if name=="日程表" and key=="事件ID":
            loc="事件表 第 9 行"
        row[key] = bad
        with patch.object(build, "read_tables", return_value=t):
            try:
                build.export(output=output)
            except ValueError as error:
                assert loc in str(error), error
                print("PASS", error)
            else:
                raise AssertionError(key)
            assert output.read_bytes() == before

finally:
    output.unlink()

t = deepcopy(source)
for loc, row in t["选项表"]:
    if row["选项ID"] == "4018":
        row["消耗"] = "精力0，Token120"
        row["获得效果"] = "学业+0"
        target = loc
data = build.compile_data(t)
study = next(o for o in data["choices"] if o["loc"] == target)
assert study["cost"] == {"精力": 0, "Token": 120}
assert study["gain"] == {"学业": 0}
print("PASS zero values and previous file preserved")
events = data["events"]
assert (len(events), sum(bool(e["schedule"]) for e in events), sum(map(len,data["nodes"].values())), len(data["choices"])) == (39,3,263,68)
assert [sum(e["subtype"] == k for e in events) for k in ("私聊","群聊")] == [18,13]
assert [e["pre"] for e in events if e["schedule"]] == ["3003","3004","3002"]
assert events[21]["pre"] == "3021和3036"
t["日程表"][0][1].update(解锁事件ID="3002", 基础消耗="精力0", 获得效果="智慧值+3")
t["事件表"][0][1]["子类型"] = "群聊"
t["事件表"][7][1]["事件名称"] = ""
t["事件表"][8][1]["事件名称"] = "过期缓存"
t["日程表"][1][1]["基础消耗"] = ""
result = build.compile_data(t)["events"]
assert [e["name"] for e in result if e["schedule"]] == ["研究技术","打游戏","去学习"]
assert all(e["chat"] is None and e["start"] is None for e in events if e["schedule"])
by_id={e["id"]:e for e in events}
for i,node,chat,pre in [(3037,300801,2005,"3003"),(3038,300901,2006,"3004"),(3039,301001,2004,"3002")]:
    e=by_id[i]
    assert (e["start"],e["chat"],e["pre"],e["weight"],e["repeat"])==(node,chat,pre,0.25,True)
assert [by_id[i]["pre"] for i in (3017,3018,3019)] == ["3003","3002","3004"]
stay=next(o for o in data["choices"] if o["id"]==4020)
assert stay["cost"]=={"精力":0} and stay["gain"]=={"心情":4}
assert result[0]["subtype"] == "私聊"
assert result[7]["pre"] == "3002"
assert result[7]["schedule"]["cost"] == {"精力":0}
assert result[8]["schedule"]["cost"] == {}
assert result[7]["schedule"]["gain"] == {"智慧值":3}
print("PASS external and local data, schedule linkage and stale formula values")
