/* Cookie Music — API 聚合中间层
 * 底层数据源：Meting API（社区公开节点，支持 netease / tencent / kugou 等）。
 * 把 Meting 的返回“洗”成客户端契约（docs/API_PROVIDER.md）。
 * 需要 Node 18+（内置全局 fetch）。
 */
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const match = /^([\w.-]+)\s*=\s*(.*)$/.exec(trimmed);
    if (!match) return;
    const key = match[1];
    if (process.env[key] !== undefined) return;
    const value = match[2].replace(/^['"]|['"]$/g, '');
    process.env[key] = value;
  });
}

loadEnvFile(path.join(__dirname, '..', '.env'));
loadEnvFile(path.join(__dirname, '.env'));
if (process.resourcesPath) {
  loadEnvFile(path.join(process.resourcesPath, '.env'));
}

const app = express();
app.use(cors());
app.use(express.json());

// 社区免费提供的 Meting API 节点（仅供测试联调）。
// 若不稳定可换其他公开节点，或用 Docker 自建，用 METING_API_URL 覆盖即可。
const METING_API_URL = process.env.METING_API_URL || 'https://api.i-meto.com/meting/api';
const DEFAULT_PORT = Number(process.env.PORT) || 3001;
const PAGE_SIZE = 30;

const NETEASE_HEADERS = {
  Referer: 'https://music.163.com/',
  'User-Agent': 'Mozilla/5.0',
};

// platform=api 时默认走网易云；其余原样透传给 Meting 的 server 参数
function toServer(platform) {
  return !platform || platform === 'api' ? 'netease' : platform;
}

async function fetchMetingJson(url) {
  const response = await fetch(url);
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch (e) {
    console.error('Meting API 返回非 JSON 数据:', text.slice(0, 200));
    return null;
  }
}

// Meting 列表项不含 id 字段，但 url/pic/lrc 里带了 &id=xxx，从中解析真实歌曲 id
function extractId(metingUrl) {
  const match = /[?&]id=(\d+)/.exec(String(metingUrl || ''));
  return match ? match[1] : '';
}

/** 在服务端跟随 302 拿到最终音频直链，并把 http 升级为 https。
 * Meting 的 type=url 是跳转链接，客户端 <audio> 播 https->http 的跳转会被拦，
 * 所以必须在这里解析成最终地址再返回。 */
async function resolveFinalUrl(startUrl) {
  let url = startUrl;
  for (let i = 0; i < 5; i++) {
    const response = await fetch(url, {
      method: 'HEAD',
      redirect: 'manual',
      headers: { 'user-agent': 'Mozilla/5.0' },
    }).catch(() => null);
    if (!response) break;
    const location = response.headers.get('location');
    if (!location) break;
    url = new URL(location, url).toString();
  }
  return url.replace(/^http:\/\//i, 'https://');
}

function formatMetingSong(song, server) {
  const id = song.id || extractId(song.url) || extractId(song.lrc) || extractId(song.pic);
  return {
    id,
    title: song.title || song.name,
    artist: song.author || song.singer,
    album: song.album || '默认专辑',
    duration: 0,
    cover: song.pic,
    platform: server,
    _url: song.url,
    _lrc: song.lrc,
  };
}

function formatNeteaseSong(song, server) {
  return {
    id: String(song.id),
    title: song.name,
    artist: (song.ar || []).map((a) => a.name).join(' / '),
    album: song.al?.name || '默认专辑',
    duration: Math.floor((song.dt || 0) / 1000),
    cover: song.al?.picUrl || '',
    platform: server,
  };
}

/** 网易云 cloudsearch：支持 offset 分页，返回 total 供前端翻页 */
async function searchNeteaseCloud(keyword, page) {
  const offset = (Math.max(1, Number(page)) - 1) * PAGE_SIZE;
  const url = `https://music.163.com/api/cloudsearch/pc?s=${encodeURIComponent(keyword)}&type=1&offset=${offset}&limit=${PAGE_SIZE}`;
  const response = await fetch(url, { headers: NETEASE_HEADERS });
  const data = await response.json();
  const songs = data.result?.songs || [];
  const total = data.result?.songCount || songs.length;
  return { songs, total };
}

// 1. 搜索接口（GET /api/search）—— 每页 30 条，网易云走 cloudsearch 分页
app.get('/api/search', async (req, res) => {
  const { keyword, platform = 'netease' } = req.query;
  const page = Math.max(1, Number(req.query.page) || 1);
  if (!keyword) {
    return res.json({ data: [], page: 1, pageSize: PAGE_SIZE, total: 0, hasMore: false });
  }

  const server = toServer(platform);

  try {
    if (server === 'netease') {
      const { songs, total } = await searchNeteaseCloud(keyword, page);
      const formattedData = songs.map((song) => formatNeteaseSong(song, server));
      return res.json({
        data: formattedData,
        page,
        pageSize: PAGE_SIZE,
        total,
        hasMore: page * PAGE_SIZE < total,
      });
    }

    // 其他平台仍走 Meting（公开节点通常不支持分页，仅第一页）
    if (page > 1) {
      return res.json({ data: [], page, pageSize: PAGE_SIZE, total: 0, hasMore: false });
    }

    const data = await fetchMetingJson(
      `${METING_API_URL}?server=${server}&type=search&id=${encodeURIComponent(keyword)}&page=1`,
    );
    if (!Array.isArray(data)) {
      return res.json({ data: [], page: 1, pageSize: PAGE_SIZE, total: 0, hasMore: false });
    }

    const formattedData = data.map((song) => formatMetingSong(song, server));
    res.json({
      data: formattedData,
      page: 1,
      pageSize: PAGE_SIZE,
      total: formattedData.length,
      hasMore: false,
    });
  } catch (error) {
    console.error('搜索报错:', error);
    res.status(500).json({ error: '搜索失败' });
  }
});

// 2. 音源解析接口（POST /api/media-source）
app.post('/api/media-source', async (req, res) => {
  const { platform } = req.query;
  const server = toServer(platform);
  const songData = req.body || {};

  try {
    let finalUrl = songData._url || songData.url; // 搜索阶段一般已带上直链

    // 没有可用直链时，用 Meting type=song 拿带签名的 url（cloudsearch 分页结果走这里）
    if (!finalUrl || String(finalUrl).includes('null')) {
      const id = songData.id || req.query.id;
      if (id) {
        const data = await fetchMetingJson(`${METING_API_URL}?server=${server}&type=song&id=${id}`);
        const hit = Array.isArray(data) ? data[0] : data;
        finalUrl = hit?.url;
      }
    }

    if (!finalUrl) {
      return res.status(404).json({ error: '未找到该歌曲的播放链接' });
    }

    // 服务端解析 302，返回最终 https 直链
    const resolved = await resolveFinalUrl(finalUrl);
    if (!resolved || String(resolved).includes('null')) {
      return res.status(404).json({ error: '未找到该歌曲的播放链接 (可能需要 VIP 或无版权)' });
    }

    res.json({
      url: resolved,
      headers: {},
    });
  } catch (error) {
    console.error('获取音源报错:', error);
    res.status(500).json({ error: '获取音源失败' });
  }
});

/** 网易云官方歌词（含翻译）。tv=1 才会返回 tlyric。 */
async function fetchNeteaseLyric(id) {
  const response = await fetch(
    `https://music.163.com/api/song/lyric?id=${id}&lv=1&tv=1&kv=1&rv=1`,
    { headers: NETEASE_HEADERS },
  );
  const data = await response.json();
  return {
    lyric: data.lrc?.lyric || '',
    translation: data.tlyric?.lyric || data.romalrc?.lyric || '',
  };
}

/** QQ 音乐歌词（含翻译）。id 一般是 songmid。 */
async function fetchTencentLyric(songmid) {
  if (!songmid) return { lyric: '', translation: '' };
  const url = `https://c.y.qq.com/lyric/fcgi-bin/fcg_query_lyric_new.fcg?songmid=${encodeURIComponent(songmid)}&g_tk=5381&loginUin=0&hostUin=0&format=json&inCharset=utf8&outCharset=utf-8&notice=0&platform=yqq&needNewCode=0&nobase64=1`;
  const response = await fetch(url, {
    headers: {
      Referer: 'https://y.qq.com/',
      'User-Agent': 'Mozilla/5.0',
    },
  });
  const text = await response.text();
  // 偶发 JSONP：MusicJsonCallback({...})
  const jsonText = text.replace(/^[^{[]+/, '').replace(/[^}\]]+$/, '');
  let data = {};
  try {
    data = JSON.parse(jsonText || text);
  } catch (e) {
    return { lyric: '', translation: '' };
  }
  return {
    lyric: data.lyric || '',
    translation: data.trans || data.tlyric || '',
  };
}

/** 从 Meting 文本/JSON 里拆出原文与翻译 */
function parseMetingLyricPayload(text) {
  let lyric = text;
  let translation = '';
  try {
    const parsed = JSON.parse(text);
    if (typeof parsed === 'string') {
      lyric = parsed;
    } else if (parsed && typeof parsed === 'object') {
      lyric = parsed.lyric || parsed.lrc || parsed.lrc?.lyric || '';
      translation = parsed.translation || parsed.tlyric || parsed.trans
        || parsed.lrc?.translation || '';
      if (typeof lyric === 'object') lyric = lyric.lyric || '';
    }
  } catch (e) {
    lyric = text;
  }
  return { lyric: String(lyric || ''), translation: String(translation || '') };
}

// 3. 歌词接口（GET /api/lyric）—— 优先返回原文 + 翻译
// 公开节点的 lrc 调用需要 auth 签名，可用 lrc 参数透传签名地址作原文兜底
app.get('/api/lyric', async (req, res) => {
  const { id, platform, lrc } = req.query;
  if (!id && !lrc) return res.status(400).json({ error: '缺少歌曲 id' });
  const server = toServer(platform);

  try {
    // 网易云：始终走官方接口，才能拿到翻译（不依赖 Meting 签名 lrc）
    if (server === 'netease' && id) {
      const result = await fetchNeteaseLyric(id);
      if (result.lyric) return res.json(result);
    }

    // QQ 音乐：官方接口带 trans 翻译字段
    if (server === 'tencent' && id) {
      const result = await fetchTencentLyric(id);
      if (result.lyric) return res.json(result);
    }

    const lyricUrl = lrc && String(lrc).startsWith(METING_API_URL)
      ? lrc
      : `${METING_API_URL}?server=${server}&type=lrc&id=${id}`;
    const response = await fetch(lyricUrl);
    const text = await response.text();
    const result = parseMetingLyricPayload(text);

    // 网易云：Meting 只有原文时，再用官方接口补翻译
    if (server === 'netease' && id && result.lyric && !result.translation) {
      const official = await fetchNeteaseLyric(id).catch(() => null);
      if (official?.translation) result.translation = official.translation;
      if (!result.lyric && official?.lyric) result.lyric = official.lyric;
    }

    res.json(result);
  } catch (error) {
    console.error('获取歌词报错:', error);
    res.status(500).json({ error: '获取歌词失败' });
  }
});

function startApiServer(options = {}) {
  const port = Number(options.port ?? DEFAULT_PORT);
  const host = options.host || process.env.HOST;

  return new Promise((resolve, reject) => {
    const server = app.listen(port, host, () => {
      const address = server.address();
      const actualPort = typeof address === 'object' && address ? address.port : port;
      const actualHost = host || 'localhost';
      console.log(`API 聚合中间层已启动: http://${actualHost}:${actualPort}`);
      console.log(`当前底层数据源: ${METING_API_URL}`);
      resolve({
        app,
        server,
        port: actualPort,
        host: actualHost,
        url: `http://${actualHost}:${actualPort}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });

    server.once('error', reject);
  });
}

if (require.main === module) {
  startApiServer().catch((error) => {
    console.error('API 聚合中间层启动失败:', error);
    process.exitCode = 1;
  });
}

module.exports = {
  app,
  startApiServer,
};
