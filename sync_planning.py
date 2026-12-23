"""从外部 Obsidian 笔记库更新仓库内的策划副本和游戏数据。"""
from shutil import copyfile

import build


def sync():
    source = build.PLAN
    target = build.ROOT / "策划"
    target.mkdir(exist_ok=True)
    if source == target:
        build.export()
        return

    files = [source / name for name in (
        "游戏概念文档.md", "系统设计文档.md", "任务1.md", "其它.md",
        "可视化开题游戏调研和策划.md", "12.22对话.md",
        "Drawing 2026-12-18 12.57.04.excalidraw.md", "事件表.xlsx",
    )]
    files.append(source.parents[1] / "附件资源" / "Pasted Image 20261218163110_274.png")
    for path in files:
        copyfile(path, target / path.name)
    build.export(target / "事件表.xlsx")


if __name__ == "__main__":
    sync()
