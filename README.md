# 桌游速查卡

打桌游的时候，总有人问「这轮到底分几步」「这个图标啥意思」「平局怎么算」。翻规则书太慢，于是就有了这个小东西：把规则浓缩成手机上一张张能左右滑的卡片，开一局摆桌上，随手就能查。

在线地址：[https://aiyanima111.github.io/boardgame-quickcards/](https://aiyanima111.github.io/boardgame-quickcards/)

## 现在能查什么

| 桌游 | 包含内容 |
| --- | --- |
| Codenames 行动代号 | 开局设置、游玩目标、回合流程、队长能说什么、得分与胜负、队长颜色图（主持人视角专属） |
| 沙丘：帝国 | 基础规则 + 伊克斯崛起 + 不朽之躯，共 12 张卡：开局摆桌、胜利条件、一轮五阶段、特使回合、揭示回合、战斗与奖励、派系与结盟、版图位置速查、图标与关键词等 |

几个用着顺手的小功能：

- **游戏切换**：顶部选游戏，各自的回合数、主题、视角分开记，互不串台。
- **扩展开关**：玩沙丘时勾上实际开的扩展，卡片和表格里的对应条目会自动出现或隐藏，不用在一堆用不上的规则里翻。
- **回合计数**：`+1 回合` / `−` / `重置`，文案跟着游戏走（Codenames 是「回合」，沙丘是「轮」）。
- **主持人视角**：Codenames 的队长颜色图只在切到主持人视角时显示，避免玩家不小心瞄到。
- **离线可用**：PWA，加到手机主屏幕后没网也能打开；深浅主题、左右滑动切卡。

## 自己跑一下

纯静态页面，没有构建步骤，也没有依赖。想本地看：

```bash
python -m http.server 8000
# 然后打开 http://127.0.0.1:8000/
```

直接双击 `index.html` 也能看，只是 Service Worker 会自动跳过（浏览器对 `file://` 有限制）。

想部署到自己的 GitHub Pages：仓库 Settings → Pages → Source 选 `main` 分支根目录就行，推一次代码会自动重建。

## 想加一款新桌游

只需要改 `data.js`，界面代码不用动。往 `window.GAMES` 里追加一个对象：

```js
{
  id: 'my-game',
  name: '我的桌游',
  subtitle: '简短的气质描述',
  minPlayers: 2,
  maxPlayers: 4,
  duration: '30–60 分钟',
  accent: '#e8543f',        // 主题色，切换游戏时会跟着变
  roundLabel: '轮',          // 回合条上的单位
  hasHostOnly: false,       // 是否需要「玩家 / 主持人」视角切换
  cards: [
    {
      id: 'setup',
      icon: '🎴',
      title: '开局设置',
      subtitle: '两分钟摆好',
      type: 'list',         // list / steps / goal / table / spymaster
      items: [
        { tag: '01', text: '第一步，<span class="hl">高亮重点</span>。' }
      ]
    }
  ]
}
```

如果这款游戏也有扩展，可以加 `modules: [{ id: 'xxx', label: '扩展名' }]`，然后给卡片标 `modules: ['xxx']`、给条目标 `module: 'xxx'`，顶部就会自动多出一排扩展开关。

两个小约定：

- `list.items[].text` 和 `steps[].detail` 允许内嵌 `<span class="hl">` 和 `<b>` 做高亮；其余字段会做 HTML 转义，直接写纯文本即可。
- 改完 `data.js` / `app.js` / `styles.css` 后，把 `index.html` 里对应的 `?v=N` 版本号往上加一位，免得留在手机缓存里的旧文件盖过新版。Service Worker 现在是联网优先，正常刷新就能拿到新版本，断网才回退缓存。

## 文件都是干嘛的

- `data.js` — 所有游戏规则数据，唯一需要经常动的文件
- `app.js` — 界面渲染、切换、计数和本地状态保存
- `index.html` / `styles.css` — 页面骨架和样式（手机优先，兼顾桌面）
- `manifest.json` / `icon.svg` / `sw.js` — PWA 图标、安装信息和离线缓存
- `rules/` — 本地放的规则书原件，已加进 `.gitignore`，不会推到公开仓库
- `.workbuddy/` — 本地开发笔记，同样不公开

## 一句说明

卡片内容是从官方规则书里整理出来的速查笔记，方便开桌时省点翻书时间；规则本身和各游戏商标归原作者与发行方所有。如果发现哪条写得不准，欢迎提 issue 或者直接改 `data.js` 发 PR。
