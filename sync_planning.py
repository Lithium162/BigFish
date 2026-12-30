"""从外部 Obsidian 笔记库单向同步，保留旧版工作簿和设计。"""
import sys
from io import BytesIO

import build


def sync(weekly=False):
    target = build.ROOT / "策划"
    if build.PLAN.resolve() == target.resolve():
        build.export()
        return
    files = [build.PLAN / name for name in (
        "系统设计文档（周日程版）.md", "任务2A-周日程改造.md", build.BOOK.name, build.REWRITE.name,
        "任务2B-日程演出与肥鱼附加事件.md",
    )]
    if not weekly:
        files.extend(build.PLAN / name for name in (
            "游戏概念文档.md", "其它.md", "可视化开题游戏调研和策划.md",
            "12.22对话.md", "Drawing 2026-12-18 12.57.04.excalidraw.md",
        ))
        files.append(build.PLAN.parents[1] / "附件资源" / "Pasted Image 20261218163110_274.png")

    # 先完整读取并校验，再发布同一份快照。
    snapshot = {path.name: path.read_bytes() for path in files}
    book = BytesIO(snapshot[build.BOOK.name])
    rewrite = BytesIO(snapshot[build.REWRITE.name])
    data = build.compile_data(build.load_sources(book, rewrite))
    target.mkdir(exist_ok=True)
    for name, content in snapshot.items():
        dest = target / name
        temp = dest.with_suffix(dest.suffix + ".tmp")
        temp.write_bytes(content)
        temp.replace(dest)
    build.publish(data, build.OUTPUT)


if __name__ == "__main__":
    sync("--weekly" in sys.argv)
