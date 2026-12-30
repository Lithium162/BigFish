# Live2D 小肥鱼说明清单

双击 [导表并启动.cmd](导表并启动.cmd) 并保留服务窗口。如果游戏已经在运行，刷新[游戏桌面](http://127.0.0.1:17361/index.html)即可。请使用支持 WebGL 2 的浏览器，直接双击 HTML 无法正常加载本地模块和模型。

## 试玩与验收

| 操作 | 已验证的表现 |
| --- | --- |
| 进入桌面 | 桌面小肥鱼在属性面板左侧，右下角显示五项属性 |
| 打开鱼缸 | 小肥鱼移入左侧水下场景，鱼缸占满屏幕，仍可点击互动 |
| 关闭鱼缸，再次打开 | 小肥鱼回到桌面属性面板左侧，重新打开鱼缸时再次移入水下场景。整个过程沿用同一块画布 |
| 静置几秒 | 自然呼吸、眨眼，头部和尾巴轻微摆动 |
| 在游戏桌面内移动鼠标，再移出桌面 | 头部和视线平滑跟随，离开后逐渐回正 |
| 第一次点击角色 | 捧碗吃饭，约 2.35 秒后恢复待机 |
| 等待动作结束，再点一次 | 吃 Token，约 1.65 秒后恢复待机。之后两种动作交替播放 |
| 打开日历，再按 Esc | 日历独占屏幕，关闭后小肥鱼随桌面重新出现 |

动作播放中再次点击不会打断当前动作。吃 Token 只播放动画，不消耗游戏资源。桌宠不读写存档，不联动日程、聊天或属性，也不调用摄像头、麦克风和 AI 服务。

## 实测范围

- Chrome 和 Edge 的独立无头浏览器会话通过了模型加载、动作与恢复、眼球跟随、呼吸、眨眼、尾巴物理参数和窗口层级检查。两次点击前后的本地存档一致。
- 检查了 1440×900、1280×720 和缩放到 1024×660 时的画面。未在其他浏览器或禁用 WebGL 2 的环境下验收。
- 原有的 `node tests/rules.cjs` 和 `node tests/browser.cjs` 均通过。

## 文件和资源

| 文件 | 用途 |
| --- | --- |
| [index.html](index.html) | 桌面内的角色按钮和透明画布 |
| [desktop.css](desktop.css) | 搜索 `.pet` 调整右下角位置、大小和脚下阴影 |
| [desktop.js](desktop.js) | 在 `refresh()` 中根据鱼缸是否可见切换角色位置 |
| [assets/tank.svg](assets/tank.svg) | 鱼缸左侧的独立水下背景，桌面仍使用原海景壁纸 |
| [pet.js](pet.js) | 模型构图、待机刷新、指针跟随和两段点击动作 |
| [模型入口](assets/live2d/small/small.model3.json) | 使用模型自带的三张 2048 贴图、物理配置和 `Touch` 动作组。原项目的 4096 备用贴图未复制 |
| [本地渲染库](vendor/mochi2d/mochi2d.js) | 从 [Mochi2D](https://github.com/waifucave/mochi2d) 的 `src/lib/view.ts` 打包，运行时无需 npm 或外部 CDN |

模型由 **狐宫静** 制作，取自本地 [Alps-Link 桌宠项目](https://github.com/Alps-Link/deepseek-whale-Desktop-pet) 的 `live2d_viewer/forms/small`。游戏使用独立副本。请保留署名、[模型使用说明](assets/live2d/small/使用说明.md)和[模型许可](assets/live2d/LICENSE-Live2D.txt)。上游将小肥鱼列为非商业二创，公开分发前请核对作者的具体授权范围。

渲染库的许可文件包括 [Mochi2D](vendor/mochi2d/LICENSE.txt)、[fflate](vendor/mochi2d/LICENSE-fflate.txt) 和 [musl 数学函数](vendor/mochi2d/LICENSE-musl.txt)。它们与模型的授权分开。
