# API 音乐源契约

当前项目采用 MusicFree 的思路：搜索结果只是媒体条目，真正播放前再解析真实音源。

## 配置入口

项目默认从根目录 `.env` 读取 API 配置，登录后可直接使用在线搜索、播放和歌词能力：

```env
VITE_API_ENABLED=true
VITE_API_BASE_URL=http://localhost:3001
VITE_API_PLATFORM=netease
VITE_API_QUALITY=standard
VITE_AUDD_TOKEN=5a30a8b33431e44089250b0a5fa3f12c

PORT=3001
METING_API_URL=https://api.i-meto.com/meting/api
```

应用内不再提供 API 配置表单，避免普通用户看到服务参数。需要调整时直接修改 `.env`：

- **在线 API**：由 `VITE_API_ENABLED` 控制。
- **API Base URL**：由 `VITE_API_BASE_URL` 控制。
- **Platform**：由 `VITE_API_PLATFORM` 控制，例如 `netease`、`tencent`、`kugou`。

如果旧版本留下了“关闭且空 Base URL”的本地配置，客户端会自动回退到 `.env` 默认值。

## 搜索接口

```http
GET /api/search?keyword=周杰伦&type=music&page=1
```

`page` 从 1 开始，每页 30 条。推荐返回：

```json
{
  "data": [
    {
      "id": "song-id",
      "title": "Song Title",
      "artist": "Artist",
      "album": "Album",
      "duration": 245,
      "cover": "https://example.com/cover.jpg"
    }
  ],
  "page": 1,
  "pageSize": 30,
  "total": 271,
  "hasMore": true
}
```

兼容字段：`name`、`songName`、`singer`、`author`、`albumName`、`picUrl`、`artwork`、`url`、`playUrl`。

## 音源接口

```http
POST /api/media-source?id=song-id&platform=api&quality=standard
content-type: application/json
```

请求体是搜索接口返回的原始歌曲对象。推荐返回：

```json
{
  "url": "https://example.com/audio.mp3",
  "headers": {}
}
```

兼容字段：`data.url`、`source.url`、`playUrl`。

## 歌词接口

```http
GET /api/lyric?id=song-id&platform=api
```

推荐返回（LRC 文本）：

```json
{
  "lyric": "[00:00.00] line",
  "translation": "[00:00.00] translated line"
}
```

`NowPlaying` 会调用 `getParsedLyric()` 解析 LRC 时间轴并随播放滚动高亮；有 `translation`（译文 LRC）时在播放页显示「译」开关，按时间戳对齐原文与翻译。

中间层实现：
- **netease**：官方歌词接口（`tv=1`）返回 `lrc` + `tlyric`
- **tencent**：QQ 歌词接口返回 `lyric` + `trans`
- 其它平台：Meting `type=lrc`，若 JSON 含翻译字段则一并返回

拿不到真实歌词时前端显示「暂无歌词」。

## 参考实现：Meting 聚合中间层

项目内置了一个基于 [Meting API](https://github.com/metowolf/Meting) 的中间层，位于 `server/`。
Meting 是一个聚合数据源，`server` 参数支持 `netease`（网易云）、`tencent`（QQ）、`kugou`（酷狗）等。

```bash
cd server && npm install
npm start          # 中间层，监听 3001
```

> 无需再本地部署网易云 API。中间层默认调用社区公开 Meting 节点
> `https://api.i-meto.com/meting/api`（仅供测试联调）。节点不稳定时，可用环境变量
> `METING_API_URL` 换成其他公开节点或自建节点，用 `PORT` 改监听端口。

客户端默认读取 `.env` 中的 `VITE_API_BASE_URL=http://localhost:3001`，
Platform 默认 `netease`。修改 `.env` 后需要重启 Vite / Electron 和中间层进程。

中间层做的事：
- `/api/search` ← Meting `type=search`，并把搜索阶段拿到的直链暂存到 `_url` 字段。
- `/api/media-source` ← 优先复用 `_url`，否则用 `type=song&id=` 再解析一次真实直链。
- `/api/lyric` ← 网易云/QQ 官方歌词（含翻译）优先，否则 Meting `type=lrc`。
