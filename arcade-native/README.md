# 网站里的 MakeCode 模拟器

网站直接使用本目录。开发时在网站根目录运行 npm run dev，构建用 npm run build。

## 从页面读到运行时

1. [游戏配置](arcade-games.ts) 指定每款游戏的引擎、版本和显示文本。[预览卡片](ArcadePreview.astro) 链接到 [播放页](ArcadePlayPage.astro)。
2. [播放器入口](arcade-player.js) 根据引擎选择原生播放器或 MakeCode iframe，并管理加载、音量、全屏和退出。
3. Boss Rush 的两个版本走 [原生播放器](arcade-native-player.js)。它加载对应游戏的 native.js，调用 [运行时](runtime.ts) 执行游戏。图像见 [image.ts](image.ts)，音频见 [audio.ts](audio.ts) 和 [音频初始化](arcade-audio-entry.js)。
4. Village Vanguard 通过 [MakeCode 模拟器](sim/simulator.html) 加载 binary.js。sim 目录保留原版脚本、样式和许可证。[网站静态路由](../../src/pages/games/sim/%5Bfile%5D.ts) 将这五个文件原样输出到 /games/sim/。

## 操作与样式

- [按键布局](arcade-layout.js)、[录像](arcade-recording.js)、[Boss Rush 存档](boss-rush-saves.js)
- [原生样式](arcade-native.css)、[全屏样式](arcade-fullscreen.css)、[iframe 样式](makecode-frame.css)

## 与网站的连接

网站路由在 src/pages/play/，通用卡片和网址处理仍由网站提供。游戏程序和封面在 public/games/ 等静态资源目录。更新 Boss Rush 的脚本是 [update-boss-rush.mjs](../../scripts/update-boss-rush.mjs)，存档测试是 [save-transfer.mjs](../../tests/save-transfer.mjs)。
