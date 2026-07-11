# Cookie Music macOS 客户端架构

目标：QQ 音乐式的多页客户端 —— 侧边栏导航 + 顶栏搜索 + 底部常驻播放栏 + 沉浸式播放页，页面切换流畅，音乐可真实播放。

## 技术栈

| 层 | 选型 | 说明 |
| --- | --- | --- |
| 客户端壳 | Electron | 无边框 macOS 窗口（`hiddenInset` 原生红绿灯） |
| 构建 | Vite | 依赖全部打包进本地产物，离线可启动，开发有 HMR |
| UI | React 18 | 函数组件 + Hooks |
| 路由 | react-router-dom（HashRouter） | Hash 路由兼容 `file://` 加载 |
| 状态 | React Context（`PlayerContext`） | 播放队列 / 播放模式 / 本地曲库全局共享 |
| 播放 | `HTMLAudioElement` | 本地文件 objectUrl 或 API 解析的真实音源 |

## 目录结构

```text
.
├── electron/
│   ├── main.js               # 主进程：窗口创建，dev 加载 Vite server，生产加载 dist/
│   └── preload.js            # contextBridge 安全桥
├── index.html                # Vite 入口
├── vite.config.mjs           # base: './'，保证 file:// 下资源可用
├── src/
│   ├── main.jsx              # 渲染入口：HashRouter + PlayerProvider
│   ├── App.jsx               # 外壳：Sidebar + TopBar + 路由出口 + PlayerBar + 弹层
│   ├── core/                 # 与 UI 无关的核心能力
│   │   ├── catalog.js        # 演示曲库、歌单/排行榜派生、歌词生成、时长工具
│   │   ├── apiProvider.js    # API 音乐源（搜索 -> 播放前解析真实音源）
│   │   ├── audioEngine.js    # useAudioEngine：真实播放、进度回写、音源解析
│   │   └── theme.js          # 封面取色 -> 全局动态渐变 CSS 变量
│   ├── store/
│   │   └── PlayerContext.jsx # 全局播放器状态与动作（队列/模式/本地曲库）
│   ├── components/           # 布局与通用组件
│   │   ├── Sidebar.jsx       # 左侧导航（在线音乐 / 我的音乐 / 精选歌单）
│   │   ├── TopBar.jsx        # 前进后退、搜索、导入、设置
│   │   ├── PlayerBar.jsx     # 底部常驻播放栏（进度、音量、模式、队列）
│   │   ├── QueueDrawer.jsx   # 右侧滑出播放队列
│   │   ├── TrackList.jsx     # 通用歌曲列表（hover 播放、播放中跳动条）
│   │   ├── Cover.jsx         # 封面（真实封面图或主题色渐变）
│   │   └── SettingsModal.jsx # API 配置弹窗
│   ├── pages/
│   │   ├── Discover.jsx      # 推荐页：轮播 Banner、推荐歌单、新歌首发、热门专辑
│   │   ├── Rank.jsx          # 排行榜：热歌/新歌/飙升/深夜
│   │   ├── PlaylistDetail.jsx# 歌单详情：播放全部/随机播放 + 列表
│   │   ├── AlbumDetail.jsx   # 专辑详情
│   │   ├── LocalMusic.jsx    # 本地音乐：拖拽/选择导入，真实播放
│   │   ├── Search.jsx        # 搜索：API 在线结果 + 本地曲库结果
│   │   └── NowPlaying.jsx    # 沉浸式播放页：旋转唱片、滚动歌词、动态背景
│   └── styles/               # base（tokens）/ layout / components / pages
├── legacy/                   # 迁移前的单页原型（CDN React + Babel），仅存档
└── docs/
```

## 分层规则

- `core/` 不依赖任何组件，只暴露纯函数和 Hook；换 UI 不需要动这层。
- `store/PlayerContext` 是唯一的播放状态来源：页面只调用 `playQueue / playItem / next / prev / togglePlay` 等动作，不直接碰 `<audio>`。
- 页面组件只做数据展示和转发动作，可以随意增删页面而不影响播放链路。

## 播放链路

1. 任意页面调用 `playQueue(list, index)` 或 `playItem(item, list)` 写入全局队列。
2. `useAudioEngine` 监听 `current` 变化，按优先级取音源：`objectUrl`（本地导入）→ `url/src`（API 已带）→ 调 `apiProvider.getMediaSource` 解析。
3. 无真实音源的演示曲目由定时器模拟进度（保证 UI 完整可演示）。
4. `<audio>` 回写时长、进度、结束事件；结束时按播放模式（顺序/随机/单曲循环）推进。
5. `theme.js` 根据当前歌曲封面/主题色刷新 `--dyn-*` CSS 变量，整个界面（渐变背景、主按钮、高亮色）随歌曲变色。

## 窗口与拖动

- macOS 用 `titleBarStyle: 'hiddenInset'` 显示原生红绿灯；侧边栏和顶栏是 `-webkit-app-region: drag` 拖动区，交互控件用 `.gm-no-drag` 排除。
- 生产模式 `win.loadFile('dist/index.html')`；开发模式设置 `VITE_DEV_SERVER_URL` 后 `win.loadURL` 连接 Vite，获得热更新。

## 流畅性做法

- 路由切换用 `key + CSS 动画` 做进场过渡，滚动容器切页自动回顶。
- 动画只用 `transform / opacity`（播放页滑入、队列抽屉、卡片 hover），避免 layout 抖动。
- 长渐变背景变化用 `transition: background 0.8s` 平滑过渡。
