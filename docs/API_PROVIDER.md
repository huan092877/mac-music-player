# API 音乐源契约

当前项目采用 MusicFree 的思路：搜索结果只是媒体条目，真正播放前再解析真实音源。

## 配置入口

打开客户端后进入 `Settings -> API Music Source`：

- **启用 API 获取音乐**：开启后搜索页会优先请求 API。
- **API Base URL**：例如 `http://localhost:3000`。
- **Platform**：传给后端的音乐源标识，例如 `qq`、`netease`、`kugou` 或自定义 `api`。

配置保存在浏览器 `localStorage` 的 `gm-api-provider-config-v1`。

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

然后在客户端「设置」里启用 API，Base URL 填 `http://localhost:3001`，
Platform 填 `netease` / `tencent` / `kugou`（不填或 `api` 默认走网易云）。

中间层做的事：
- `/api/search` ← Meting `type=search`，并把搜索阶段拿到的直链暂存到 `_url` 字段。
- `/api/media-source` ← 优先复用 `_url`，否则用 `type=song&id=` 再解析一次真实直链。
- `/api/lyric` ← 网易云/QQ 官方歌词（含翻译）优先，否则 Meting `type=lrc`。
