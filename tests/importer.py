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
    for name, key, bad in [
        ("事件表", "事件ID", "3001"),
        ("事件表", "会话ID", "999"),
        ("事件表", "起始节点", "345"),
        ("选项表", "跳转节点", ""),
        ("选项表", "跳转节点", "999"),
        ("选项表", "选择条件", "学业十二"),
        ("对话表", "发送者ID", "666"),
    ]:
        t = deepcopy(source)
        loc, row = t[name][1 if key == "事件ID" else 0]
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
        row["消耗"] = "精力0，资金2"
        row["获得效果"] = "学业+0"
        target = loc
data = build.compile_data(t)
study = next(o for o in data["choices"] if o["loc"] == target)
assert study["cost"] == {"精力": 0, "资金": 2}
assert study["gain"] == {"学业": 0}
print("PASS zero values and previous file preserved")
