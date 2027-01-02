import sys
from pathlib import Path
from tempfile import NamedTemporaryFile
from unittest.mock import patch
from copy import deepcopy

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import build

source = build.load_sources()
with NamedTemporaryFile(dir=build.ROOT / "tests", suffix=".js", delete=False) as tmp:
    output = Path(tmp.name)
try:
    build.export(output=output)
    before = output.read_bytes()
    assert before == build.OUTPUT.read_bytes()
    build.export(build.ROOT / "策划" / build.BOOK.name, output, build.ROOT / "策划" / build.REWRITE.name)
    assert output.read_bytes() == before
    for name, key, bad in [
        ("日程事件表", "日程分类", "不是日程"),
        ("附加事件", "可触发日程ID", "8888"),
        ("附加事件", "表情名", ""),
        ("附加事件", "场景文本", ""),
        ("养成投放","份数","0"),
        ("养成投放","帮助ID","5999"),
        ("帮助参数","等级2","1"),
        ("帮助参数","技术","错"),
        ("鱼缸话题","行序","2"),
        ("日程事件表", "解锁事件ID", "999"),
        ("日程事件表", "技术", "25.5"),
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
        row[key] = bad
        with patch.object(build, "load_sources", return_value=t):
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
assert len(data["topics"])==10 and len(data["helps"])==5
assert (len(events), sum(bool(e["schedule"]) for e in events), sum(map(len,data["nodes"].values())), len(data["choices"])) == (41,5,250,67)
assert [sum(e["subtype"] == k for e in events) for k in ("私聊","群聊")] == [16,13]
assert [e["pre"] for e in events if e["schedule"]] == ["3003","3004","3002","3040","3041"]
assert not {3007,3022} & {e["id"] for e in events}
assert [e["name"] for e in events if e["schedule"]] == ["研究技术","打游戏","去学习","参数调优","插件开发"]
assert {k:[e["id"] for e in v] for k,v in data["extras"].items()} == {
    3008:[5001],3010:[5002],3009:[5003],3015:[5004],3016:[5005]}
assert all("affinity" not in v[0] for v in data["extras"].values())
assert data["extras"][3010][0]["expression"] == "bubble_slide"
assert all(e["schedule"]["cost"] == {} for e in events if e["schedule"])
t["日程事件表"][0][1].update(解锁事件ID="3002", 技术="-3", 智慧值="+3")
t["日程事件表"][1][1]["心情"] = ""

t["事件表"][0][1]["子类型"] = "群聊"
trial = build.compile_data(t)
assert [e["id"] for e in trial["extras"][3010]] == [5002]
result = trial["events"]
assert all(e["chat"] is None and e["start"] is None for e in events if e["schedule"])
by_id={e["id"]:e for e in events}
for i,node,chat,pre in [(3037,303701,2005,"3003"),(3038,303801,2006,"3004"),(3039,303901,2004,"3002")]:
    e=by_id[i]
    assert (e["start"],e["chat"],e["pre"],e["weight"],e["repeat"])==(node,chat,pre,0.25,True)
assert [by_id[i]["pre"] for i in (3017,3018,3019)] == ["3003","3002","3004"]
stay=next(o for o in data["choices"] if o["id"]==4020)
assert stay["cost"]=={"精力":0} and stay["gain"]=={"心情":4}
assert result[0]["subtype"] == "私聊"
assert result[6]["pre"] == "3002"
assert result[6]["schedule"]["gain"] == {"心情":-8,"学业":0,"技术":-3,"亲密度":0,"智慧值":3}
assert result[7]["schedule"]["gain"]["心情"] == 0
assert by_id[3010]["schedule"]["gain"]["学业"] == 25
print("PASS external and local data, signed gains, bound extras and previous story")

for item in data["helps"].values():
    assert item["thresholds"] == ([1,2,3,5,7] if item["id"]==5005 else [1,3,6,10,15])
    assert data["extras"][item["target"]][0]["id"]==item["id"]
for event,skill_id in [(3014,5001),(3012,5002),(3013,5003),(3061,5004),(3062,5005)]:
    assert data["rewards"][event]["id"]==skill_id
