# arcade-native

[中文](#中文)

[ArcadePlayPage](ArcadePlayPage.astro) renders a full-page game player in Astro. [ArcadePreview](ArcadePreview.astro) adds an optional card that links to the game. Both components use the same `game` prop to look up a game in [arcade-games.ts](arcade-games.ts).

## Register a game

Add an entry to `arcadeGames`. This example uses `demo` as the game ID and reads its cover from `public/games/demo/cover.png`.

```ts
'demo': {
  title: 'Demo',
  cover: '/games/demo/cover.png',
  version: '1',
  engine: 'native',
},
```

## Start the game

For `engine: 'native'`, the [player](arcade-native-player.js) loads `public/games/demo/native.js`. Export a function named `mountGame` from that file. The [runtime](runtime.ts) calls it on startup and after each reset.

```js
export function mountGame({ scene, game, screen }) {
  scene.setBackgroundColor(15);
  let x = 0;
  game.onUpdate(() => { x = (x + 1) % 153; });
  game.onPaint(() => screen.fillRect(x, 56, 8, 8, 1));
}
```

This example moves a white square across a black canvas. `game.onUpdate` advances its position and `game.onPaint` draws it. Keeping `x` inside `mountGame` resets the square to the left edge whenever the game restarts.

For `engine: 'makecode'`, put the compiled MakeCode program in `public/games/demo/binary.js` and serve the contents of [sim/](sim/) at `/games/sim/`.

## Render the player

Use this in `src/pages/play/demo.astro`. The component supplies its own `<html>` and `<body>`, so place it at the top level.

```astro
---
import ArcadePlayPage from '../../arcade-native/ArcadePlayPage.astro';
---
<ArcadePlayPage game="demo" />
```

## Add a preview card

In a page such as `src/pages/index.astro`, add the card wherever you want the game link to appear.

```astro
---
import ArcadePreview from '../arcade-native/ArcadePreview.astro';
---
<ArcadePreview game="demo" eager />
```

The card links to `/play/demo/`. The optional `eager` prop gives the cover image high loading priority. It defaults to `false` and only affects the image.

## Troubleshooting

- **Missing imports.** Both components use `withBaseUrl` from `../utils/url`. The card also imports `../components/WikiCard.astro`. Supply these dependencies or adapt the imports. The player uses `@lucide/astro` for icons and `@ffmpeg/core` for recording.
- **Game file returns 404.** Check that the directory name matches the game ID and the filename matches the selected engine.
- **Missing `mountGame`.** The native player expects a named JavaScript export. Renaming a MakeCode `main.ts` file to `native.js` won’t create that export.

---

## 中文

[ArcadePlayPage](ArcadePlayPage.astro) 用于在 Astro 中显示完整的游戏页面。需要预览卡片时，可以用 [ArcadePreview](ArcadePreview.astro) 生成带链接的封面。两个组件都通过 `game` 参数读取 [arcade-games.ts](arcade-games.ts) 中对应的游戏配置。

### 注册游戏

在 `arcadeGames` 对象中添加一项。下面用 `demo` 作为游戏 ID，封面放在 `public/games/demo/cover.png`。

```ts
'demo': {
  title: 'Demo',
  cover: '/games/demo/cover.png',
  version: '1',
  engine: 'native',
},
```

### 编写游戏入口

选择 `engine: 'native'` 时，[播放器](arcade-native-player.js) 会加载 `public/games/demo/native.js`。在这个文件中导出名为 `mountGame` 的函数。[运行时](runtime.ts) 会在游戏启动和每次重置时调用它。

```js
export function mountGame({ scene, game, screen }) {
  scene.setBackgroundColor(15);
  let x = 0;
  game.onUpdate(() => { x = (x + 1) % 153; });
  game.onPaint(() => screen.fillRect(x, 56, 8, 8, 1));
}
```

运行后，黑色画布上会出现一个向右移动的白色方块。`game.onUpdate` 负责更新位置，`game.onPaint` 负责绘制。把 `x` 定义在 `mountGame` 里面，每次重开时方块都会从左边缘重新出发。

选择 `engine: 'makecode'` 时，将 MakeCode 编译生成的程序放在 `public/games/demo/binary.js`，并将 [sim/](sim/) 里的文件部署到 `/games/sim/`。

### 调用播放器

在 `src/pages/play/demo.astro` 中使用下面的代码。组件已经包含 `<html>` 和 `<body>`，直接放在页面最外层即可。

```astro
---
import ArcadePlayPage from '../../arcade-native/ArcadePlayPage.astro';
---
<ArcadePlayPage game="demo" />
```

### 插入预览卡片

以 `src/pages/index.astro` 为例，在需要显示游戏入口的位置插入卡片。

```astro
---
import ArcadePreview from '../arcade-native/ArcadePreview.astro';
---
<ArcadePreview game="demo" eager />
```

卡片会链接到 `/play/demo/`。可选参数 `eager` 默认为 `false`，开启后只提高封面图片的加载优先级。

### 常见问题

- **找不到依赖。** 两个组件都从 `../utils/url` 导入 `withBaseUrl`，卡片还依赖 `../components/WikiCard.astro`。移植时可以带上这些依赖，也可以调整导入路径。播放器使用 `@lucide/astro` 显示图标，使用 `@ffmpeg/core` 录制视频。
- **游戏文件返回 404。** 检查目录名是否与游戏 ID 一致，以及文件名是否与所选引擎对应。
- **找不到 `mountGame`。** 原生播放器要求 JavaScript 模块按名称导出这个函数。直接把 MakeCode 的 `main.ts` 改名为 `native.js` 不会生成对应的导出。
