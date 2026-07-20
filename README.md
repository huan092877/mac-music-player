# Cookie Music macOS Player

QQ 音乐风格的 macOS 音乐播放器客户端：Electron + Vite + React，多页导航、底部常驻播放栏、沉浸式播放页、动态取色背景、API 音乐源、本地导入和真实音频播放。

## 功能

### 发现与浏览
- **推荐页**：轮播 Banner、猜你喜欢（可换一批）、推荐歌单、新歌首发、热门专辑
- **浏览 / 歌手 / 专辑 / 歌曲 / 电台 / 排行榜**：完整曲库导航，真实封面与歌手照片
- **搜索**：本地曲库过滤 + 在线 API 分页搜索；点击搜索框显示**最近搜索 + 热门搜索**

### 播放
- **底部播放栏**：进度、音量、播放模式（循环 / 随机 / 单曲循环）、播放队列、我喜欢
- **沉浸式播放页**：旋转封面、同步歌词与翻译、动态渐变背景
- **内置曲库 / 本地文件**：默认 API 可用时自动搜索匹配音源与歌词

### 个人与收藏
- **登录 / 注册**（本地账号，localStorage 持久化）
- **我喜欢**：收藏歌曲自动生成歌单
- **最近播放**、**个人中心**（统计、搜索历史）

### 其他
- **MV**：周杰伦本地专辑视频（按专辑浏览、搜索、连播；内嵌 MP4 播放）
- **听歌识曲**（AudD API，顶栏 🎤）
- **导入本地音乐**（mp3 / m4a / aac / wav / flac / ogg / opus）
- **动态配色**：界面主色随当前歌曲封面变化
- **浅色 / 深色主题**：顶栏一键切换，设置里可选跟随系统

## 运行

```bash
npm install

# 方式一：直接跑客户端（先构建再启动 Electron）
npm run start

# 方式二：开发模式（两个终端，带热更新）
npm run dev        # 终端 1：Vite dev server
npm run app:dev    # 终端 2：Electron 连接 dev server

# 在线 API 中间层（搜索 / 播放 / 歌词，默认读取根目录 .env）
cd server && npm install && npm start   # 默认 http://localhost:3001
```

## 本地 MV（内嵌播放）

资源放在 `public/media/videos/`。浏览器/Electron 内嵌 `<video>` 不支持 MKV，需先批量转为 MP4：

```bash
brew install ffmpeg          # 首次需要
npm run videos:convert       # MKV → MP4，完成后自动扫描目录
# 或一步到位：
npm run videos:setup
```

新增视频后重新扫描：`npm run videos:scan`

## 打包 macOS 应用

```bash
npm run pack:mac   # 生成未压缩 .app，便于本机检查
npm run dist:mac   # 生成 dmg / zip，输出到 out/
```

打包时 `public` 不会复制进 `dist` / asar。`electron-builder` 会把 `public/media`
放到 `Contents/Resources/media`，应用内的 `/media/...` 会通过 `cookie-media://`
映射到 `process.resourcesPath/media`。在线 API 中间层会随 Electron 主进程自动启动，
默认监听 `127.0.0.1:3001`。

## 在线音乐 API

项目已生成默认 `.env`，登录后即可直接搜索 / 播放在线音乐，无需用户手动配置。

默认配置：
- `VITE_API_ENABLED=true`
- `VITE_API_BASE_URL=http://localhost:3001`
- `VITE_API_PLATFORM=netease`
- `PORT=3001`
- `METING_API_URL=https://api.i-meto.com/meting/api`

如果要切换平台或中间层地址，直接修改 `.env` 后重启 Vite / Electron 和 `server`。

接口契约见 `docs/API_PROVIDER.md`。

## 架构

分层：`core/`（曲库 / API / 播放引擎 / 取色 / 识曲）→ `store/`（播放 / 用户状态）→ `components/` + `pages/`（UI）。详见 `docs/ARCHITECTURE.md`。

## 后续可补充方向

| 优先级 | 方向 | 说明 |
| --- | --- | --- |
| 中 | macOS 媒体键 | 系统级播放/暂停/上一首/下一首 |
| 低 | 下载缓存 | 离线保存 API 音源 |
