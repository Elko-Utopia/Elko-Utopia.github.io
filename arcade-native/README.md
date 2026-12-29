# arcade-native

[ArcadePreview](ArcadePreview.astro) renders a linked game card. [ArcadePlayPage](ArcadePlayPage.astro) renders the entire HTML document for the game. Both take the same `game` key from [arcade-games.ts](arcade-games.ts).

[Boss Rush 2.0](https://elko-utopia.github.io/play/boss-rush/) · [MakeCode project](https://arcade.makecode.com/S51314-52787-53835-46910) · [Game files](https://github.com/Elko-Utopia/Elko-Utopia.github.io/tree/main/games/boss-rush) · [Generated HTML](https://github.com/Elko-Utopia/Elko-Utopia.github.io/tree/main/play/boss-rush) · [中文](#中文)

## Add a game card

In `src/pages/games.astro`, import the component in the frontmatter and place it wherever the card should appear.

```astro
---
import ArcadePreview from '../arcade-native/ArcadePreview.astro';
---
<ArcadePreview game="boss-rush" eager />
<ArcadePreview game="boss-rush-1" />
```

The first card links to `/play/boss-rush/`. The optional `eager` flag gives the cover image high loading priority. Omit it for cards further down the page. It defaults to `false` and has no effect on game loading.

## Create the play route

This site already has `src/pages/play/[game].astro`. To reuse the component in another static Astro site, put the following in that file. The component includes its own `<html>` and `<body>`, so use it at the top level.

```astro
---
import ArcadePlayPage from '../../arcade-native/ArcadePlayPage.astro';
import { arcadeGames, type ArcadeGame } from '../../arcade-native/arcade-games';

export function getStaticPaths() {
  return Object.keys(arcadeGames).map(game => ({ params: { game } }));
}

const game = Astro.params.game as ArcadeGame;
---
<ArcadePlayPage game={game} />
```

Astro generates one page per key. The existing keys are `boss-rush`, `boss-rush-1` and `village-vanguard`. The page reads the language from the URL, saved preference or browser. The optional `lang` prop currently has no effect.

## Add a small game

1. Add this entry inside the `arcadeGames` object in [arcade-games.ts](arcade-games.ts). Put the cover at `public/games/demo/cover.png`.

```ts
'demo': {
  title: 'Demo',
  cover: '/games/demo/cover.png',
  version: '1',
  engine: 'native',
},
```

2. Create `public/games/demo/native.js`. The [player](arcade-native-player.js) imports the named export `mountGame`. The [runtime](runtime.ts) passes the game APIs to it on each start or reset.

```js
export function mountGame({ scene, game, screen }) {
  scene.setBackgroundColor(15);
  let x = 0;
  game.onUpdate(() => { x = (x + 1) % 153; });
  game.onPaint(() => screen.fillRect(x, 56, 8, 8, 1));
}
```

3. Add `<ArcadePreview game="demo" />` alongside the other cards. Run `npm run dev` from the Astro project root and open `/play/demo/` on the local server. A white square should move across a black background.

### Integration notes

- **Moving to another project.** Place this folder at `src/arcade-native/`. The components import the site's `src/utils/url.ts` helper and the preview uses `src/components/WikiCard.astro`. Supply those dependencies or replace them with your own URL helper and card. The player also uses `@lucide/astro` and `@ffmpeg/core`.
- **404 on launch.** The registry key, route and directory name must match. For `demo`, the browser requests `/games/demo/native.js`. The player appends the configured version for cache invalidation.
- **Missing `mountGame`.** A MakeCode `main.ts` file cannot be used as-is. For the simulator path, set `engine: 'makecode'`, serve the compiled `binary.js` from the game's directory and serve the contents of [sim/](sim/) at `/games/sim/`.

---

## 中文

[ArcadePreview](ArcadePreview.astro) 生成带链接的游戏预览卡片，[ArcadePlayPage](ArcadePlayPage.astro) 生成完整的游戏页面。两个组件都通过 `game` 指定游戏，值取自 [arcade-games.ts](arcade-games.ts) 里的配置键名。

[Boss Rush 2.0](https://elko-utopia.github.io/play/boss-rush/) · [MakeCode 原始项目](https://arcade.makecode.com/S51314-52787-53835-46910) · [网页端游戏文件](https://github.com/Elko-Utopia/Elko-Utopia.github.io/tree/main/games/boss-rush) · [构建后的 HTML](https://github.com/Elko-Utopia/Elko-Utopia.github.io/tree/main/play/boss-rush)

### 插入游戏卡片

以 `src/pages/games.astro` 为例，在文件顶部导入组件，在需要显示卡片的位置插入 `ArcadePreview`。

```astro
---
import ArcadePreview from '../arcade-native/ArcadePreview.astro';
---
<ArcadePreview game="boss-rush" eager />
<ArcadePreview game="boss-rush-1" />
```

第一张卡片会链接到 `/play/boss-rush/`。`eager` 只提高封面图片的加载优先级，默认值为 `false`。首屏卡片可以加上这个属性，下面的卡片按需加载即可。它不会预加载游戏。

### 生成游戏页面

本站已经有 `src/pages/play/[game].astro`。在其他 Astro 静态网站中复用时，可以按下面的示例创建这个文件。`ArcadePlayPage` 自带 `<html>` 和 `<body>`，直接放在页面最外层即可。

```astro
---
import ArcadePlayPage from '../../arcade-native/ArcadePlayPage.astro';
import { arcadeGames, type ArcadeGame } from '../../arcade-native/arcade-games';

export function getStaticPaths() {
  return Object.keys(arcadeGames).map(game => ({ params: { game } }));
}

const game = Astro.params.game as ArcadeGame;
---
<ArcadePlayPage game={game} />
```

构建时，每个配置键都会生成一个页面。目前可用的键名有 `boss-rush`、`boss-rush-1` 和 `village-vanguard`。页面依次读取网址中的语言设置、本地偏好和浏览器语言。组件声明的可选参数 `lang` 目前不生效。

### 接入一个小游戏

1. 在 [arcade-games.ts](arcade-games.ts) 的 `arcadeGames` 对象里加入下面这项，把封面放到 `public/games/demo/cover.png`。

```ts
'demo': {
  title: 'Demo',
  cover: '/games/demo/cover.png',
  version: '1',
  engine: 'native',
},
```

2. 新建 `public/games/demo/native.js`，按下面的写法导出名为 `mountGame` 的函数。[播放器](arcade-native-player.js) 加载这个模块后，每次启动或重置游戏，[运行时](runtime.ts) 都会调用该函数并传入游戏所需的接口。

```js
export function mountGame({ scene, game, screen }) {
  scene.setBackgroundColor(15);
  let x = 0;
  game.onUpdate(() => { x = (x + 1) % 153; });
  game.onPaint(() => screen.fillRect(x, 56, 8, 8, 1));
}
```

3. 在其他卡片旁加入 `<ArcadePreview game="demo" />`。在 Astro 项目根目录执行 `npm run dev`，打开本地服务的 `/play/demo/`。黑色背景上应该有一个横向移动的白色方块。

### 接入时的常见问题

- **组件移到其他项目后找不到依赖。** 把本目录放在 `src/arcade-native/` 下。两个组件都引用了本站的 `src/utils/url.ts`，预览卡片还依赖 `src/components/WikiCard.astro`。可以一并引入这些依赖，也可以换成自己项目里的路径处理函数和卡片组件。播放器还用到了 `@lucide/astro` 和 `@ffmpeg/core`。
- **启动时返回 404。** 检查配置键名、路由和游戏目录名是否一致。示例中的播放器会请求 `/games/demo/native.js`，并附上配置里的版本号来更新缓存。
- **找不到 `mountGame`。** MakeCode 的 `main.ts` 不能直接当作 `native.js` 使用。要接入 MakeCode 模拟器，将引擎设为 `engine: 'makecode'`，把编译好的 `binary.js` 放在对应游戏目录下，并将 [sim/](sim/) 内的文件部署到 `/games/sim/`。
