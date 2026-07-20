/* Cookie Music — API 音乐源（参考 MusicFree 的“搜索条目 -> 播放前解析真实音源”契约） */
import { clockFmt } from './catalog.js';

const DEFAULT_ENDPOINTS = {
  search: '/api/search',
  mediaSource: '/api/media-source',
  lyric: '/api/lyric',
};

const LS_KEY = 'gm-api-provider-config-v1';

function normalizeBaseUrl(baseUrl) {
  return String(baseUrl || '').trim().replace(/\/+$/, '');
}

function envValue(key, fallback = '') {
  return String(import.meta.env?.[key] ?? fallback).trim();
}

function envFlag(key, fallback = true) {
  const value = envValue(key);
  if (!value) return fallback;
  return ['1', 'true', 'yes', 'on'].includes(value.toLowerCase());
}

const DEFAULT_CONFIG = {
  enabled: envFlag('VITE_API_ENABLED', true),
  baseUrl: normalizeBaseUrl(envValue('VITE_API_BASE_URL', 'http://localhost:3001')),
  platform: envValue('VITE_API_PLATFORM', 'netease') || 'netease',
  endpoints: DEFAULT_ENDPOINTS,
  quality: envValue('VITE_API_QUALITY', 'standard') || 'standard',
  // 听歌识曲（AudD）默认 Token，可在设置里改成自己的
  auddToken: envValue('VITE_AUDD_TOKEN', '5a30a8b33431e44089250b0a5fa3f12c'),
};

function joinUrl(baseUrl, path) {
  if (/^https?:\/\//i.test(path)) return path;
  const normalizedBase = normalizeBaseUrl(baseUrl);
  const normalizedPath = String(path || '').startsWith('/') ? path : `/${path || ''}`;
  return `${normalizedBase}${normalizedPath}`;
}

function mergeConfig(saved = {}) {
  const normalizedSavedBaseUrl = normalizeBaseUrl(saved.baseUrl);
  const isLegacyBlankConfig = saved.enabled === false && !normalizedSavedBaseUrl;
  if (isLegacyBlankConfig) return { ...DEFAULT_CONFIG };

  return {
    ...DEFAULT_CONFIG,
    ...saved,
    baseUrl: normalizedSavedBaseUrl || DEFAULT_CONFIG.baseUrl,
    platform: String(saved.platform || DEFAULT_CONFIG.platform || 'netease').trim(),
    quality: String(saved.quality || DEFAULT_CONFIG.quality || 'standard').trim(),
    endpoints: { ...DEFAULT_ENDPOINTS, ...(saved.endpoints || {}) },
    auddToken: String(saved.auddToken ?? DEFAULT_CONFIG.auddToken).trim(),
  };
}

export function loadConfig() {
  try {
    return mergeConfig(JSON.parse(localStorage.getItem(LS_KEY)) || {});
  } catch (e) {
    return { ...DEFAULT_CONFIG };
  }
}

export function saveConfig(config) {
  const next = mergeConfig(config);
  localStorage.setItem(LS_KEY, JSON.stringify(next));
  // 通知正在展示的页面（如搜索页）配置已变化，立即生效
  window.dispatchEvent(new CustomEvent('gm-api-config-changed'));
  return next;
}

async function requestJson(url, options) {
  const response = await fetch(url, options);
  const text = await response.text();
  let payload = null;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch (e) {
    payload = text;
  }
  if (!response.ok) {
    const detail = payload && payload.error ? `: ${payload.error}` : '';
    throw new Error(`API request failed ${response.status}${detail}`);
  }
  return payload;
}

export function normalizeSong(raw, index, platform) {
  const id = raw.id || raw.songmid || raw.mid || raw.hash || `${platform}-${index}`;
  const title = raw.title || raw.name || raw.songName || 'Unknown Track';
  const artist = raw.artist || raw.singer || raw.author || raw.artists?.map?.((x) => x.name || x).join(', ') || 'Unknown Artist';
  const albumTitle = raw.album || raw.albumName || raw.disc || 'API Music';
  const duration = raw.duration || raw.interval || raw.dur || 0;
  const seconds = typeof duration === 'number' ? duration > 1000 ? Math.round(duration / 1000) : duration : 0;
  const durationText = typeof duration === 'string' && duration.includes(':') ? duration : (raw.dur || raw.durationText || '0:00');
  const cover = raw.artwork || raw.cover || raw.pic || raw.picUrl || raw.img || '';
  const album = {
    id: `api-${raw.albumId || albumTitle}`.replace(/\s+/g, '-').toLowerCase(),
    title: albumTitle,
    artist,
    year: raw.year || new Date().getFullYear(),
    colors: raw.colors || ['#1abc9c', '#12836d'],
    seed: cover || albumTitle,
    artwork: cover,
  };
  return {
    album,
    track: {
      n: index + 1,
      id,
      platform,
      title,
      artist,
      album: albumTitle,
      dur: seconds ? clockFmt(seconds) : durationText,
      artwork: cover,
      apiPayload: raw,
      source: raw.source || raw.qualities || null,
      url: raw.url || raw.playUrl || '',
    },
  };
}

function normalizeSearchPayload(payload, platform) {
  const list = Array.isArray(payload)
    ? payload
    : payload?.data || payload?.songs || payload?.result?.songs || payload?.result || [];
  return list.map((item, index) => normalizeSong(item, index, platform));
}

export async function search(keyword, options = {}) {
  const config = { ...loadConfig(), ...options.config };
  if (!config.enabled || !config.baseUrl || !keyword) {
    return { items: [], page: 1, pageSize: 30, total: 0, hasMore: false };
  }

  const page = Math.max(1, Number(options.page) || 1);
  const url = new URL(joinUrl(config.baseUrl, config.endpoints.search));
  url.searchParams.set('keyword', keyword);
  url.searchParams.set('type', 'music');
  url.searchParams.set('page', String(page));
  const payload = await requestJson(url.toString());
  const items = normalizeSearchPayload(payload, config.platform || 'api');
  return {
    items,
    page: payload?.page || page,
    pageSize: payload?.pageSize || 30,
    total: payload?.total ?? items.length,
    hasMore: payload?.hasMore ?? false,
  };
}

export async function getMediaSource(item, quality) {
  const config = loadConfig();
  const track = item?.track || item;
  if (!track) return null;

  const inlineUrl = track.source?.[quality || config.quality]?.url || track.url || track.playUrl;
  if (inlineUrl) return { url: inlineUrl, headers: track.headers || {} };

  if (!config.enabled || !config.baseUrl) return null;

  const url = new URL(joinUrl(config.baseUrl, config.endpoints.mediaSource));
  url.searchParams.set('id', track.id || '');
  url.searchParams.set('platform', track.platform || config.platform || 'api');
  url.searchParams.set('quality', quality || config.quality || 'standard');
  const payload = await requestJson(url.toString(), {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(track.apiPayload || track),
  });
  const mediaUrl = payload?.url || payload?.data?.url || payload?.source?.url || payload?.playUrl;
  if (!mediaUrl) return null;
  return { url: mediaUrl, headers: payload.headers || payload.data?.headers || {} };
}

export async function getLyric(item) {
  const config = loadConfig();
  const track = item?.track || item;
  if (!config.enabled || !config.baseUrl || !track?.id) return null;
  const url = new URL(joinUrl(config.baseUrl, config.endpoints.lyric));
  url.searchParams.set('id', track.id);
  url.searchParams.set('platform', track.platform || config.platform || 'api');
  // 搜索结果若带了签名歌词地址（如 Meting 节点），透传给中间层
  const signedLrc = track.apiPayload?._lrc || track.apiPayload?.lrc;
  if (signedLrc) url.searchParams.set('lrc', signedLrc);
  return requestJson(url.toString()).catch(() => null);
}

/** 把 LRC 文本解析成 [{ t: 秒, text }]，按时间排序，过滤空行 */
export function parseLrc(lrc) {
  if (!lrc || typeof lrc !== 'string') return [];
  const timeTag = /\[(\d{1,2}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
  const lines = [];
  lrc.split(/\r?\n/).forEach((raw) => {
    timeTag.lastIndex = 0;
    const text = raw.replace(timeTag, '').trim();
    timeTag.lastIndex = 0;
    let match = timeTag.exec(raw);
    while (match) {
      const min = Number(match[1]);
      const sec = Number(match[2]);
      const frac = match[3] ? Number(`0.${match[3]}`) : 0;
      const t = min * 60 + sec + frac;
      if (text) lines.push({ t, text });
      match = timeTag.exec(raw);
    }
  });
  return lines.sort((a, b) => a.t - b.t);
}

/**
 * 同一时间戳出现两行（常见于原文+译文写在同一 LRC）时，第二行当作翻译。
 */
export function coalesceSameTimestamp(lines) {
  if (!lines?.length) return [];
  const result = [];
  lines.forEach((line) => {
    const prev = result[result.length - 1];
    if (prev && Math.abs(prev.t - line.t) < 0.08 && !prev.translation && line.text !== prev.text) {
      prev.translation = line.text;
      return;
    }
    result.push({ t: line.t, text: line.text, translation: line.translation || '' });
  });
  return result;
}

/** 按时间戳把原文与翻译对齐（容差 2s，兼容部分平台时间轴略偏） */
export function mergeLyricTranslation(original, translation) {
  if (!original?.length) return [];
  if (!translation?.length) {
    return coalesceSameTimestamp(original);
  }

  const merged = original.map((line) => {
    let best = null;
    let bestDiff = Infinity;
    translation.forEach((item) => {
      const diff = Math.abs(item.t - line.t);
      if (diff < bestDiff && diff <= 2) {
        bestDiff = diff;
        best = item;
      }
    });
    return { ...line, translation: best?.text || '' };
  });

  // 若独立翻译轨几乎没对上，再尝试“同时间戳双行”写法
  if (!merged.some((line) => line.translation)) {
    return coalesceSameTimestamp(original);
  }
  return merged;
}

/** 拉取并解析歌词；返回 [{ t, text, translation }]，失败或无歌词返回 null */
export async function getParsedLyric(item) {
  const payload = await getLyric(item).catch(() => null);
  if (!payload) return null;
  const lrc = payload.lyric
    || payload.lrc?.lyric
    || (typeof payload.lrc === 'string' ? payload.lrc : '')
    || (typeof payload === 'string' ? payload : '');
  const tlyric = payload.translation
    || payload.tlyric
    || payload.trans
    || payload.lrc?.translation
    || '';
  const lines = mergeLyricTranslation(parseLrc(lrc), parseLrc(tlyric));
  return lines.length ? lines : null;
}

const SKIP_ARTISTS = ['Local Files', '本地音乐', 'Unknown Artist'];

function normText(s) {
  return String(s || '').toLowerCase().replace(/[\s\-_.·]/g, '');
}

/** 从搜索结果里挑最匹配的一条（歌名 > 歌手 > 专辑） */
function pickBestMatch(items, title, artist, albumTitle) {
  if (!items.length) return null;
  const nt = normText(title);
  const na = normText(artist);
  const nAlbum = normText(albumTitle);

  let best = null;
  let bestScore = -1;
  items.forEach((item) => {
    let score = 0;
    const it = normText(item.track.title);
    const ia = normText(item.track.artist || item.album?.artist);
    const ialbum = normText(item.track.album || item.album?.title);

    if (it === nt) score += 10;
    else if (it.includes(nt) || nt.includes(it)) score += 5;

    if (na && ia && (ia === na || ia.includes(na) || na.includes(ia))) score += 8;
    if (nAlbum && ialbum && (ialbum.includes(nAlbum) || nAlbum.includes(ialbum))) score += 4;

    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  });
  return bestScore > 0 ? best : items[0];
}

function searchKeywordForItem(item) {
  const title = item?.track?.title?.trim();
  if (!title) return '';
  const artist = item.track.artist || item.album?.artist || '';
  return artist && !SKIP_ARTISTS.includes(artist) ? `${title} ${artist}` : title;
}

/** 搜索并写入 API 元数据（platform / id / apiPayload），供播放与歌词共用同一条匹配 */
export async function matchTrackMetadata(item) {
  const config = loadConfig();
  if (!config.enabled || !config.baseUrl || !item?.track?.title) return null;

  // 已是 API 搜索结果，或之前匹配过 —— 不再重复搜索
  if (item.track.apiPayload && item.track.platform && item.track.id) {
    item.track._matchedId = item.track._matchedId || item.track.id;
    return item;
  }
  if (item.track._matchedId && item.track.apiPayload) return item;

  const keyword = searchKeywordForItem(item);
  if (!keyword) return null;

  const { items } = await search(keyword);
  const hit = pickBestMatch(
    items,
    item.track.title,
    item.track.artist || item.album?.artist,
    item.track.album || item.album?.title,
  );
  if (!hit) return null;

  const t = item.track;
  t.platform = hit.track.platform;
  t.id = hit.track.id;
  t.apiPayload = hit.track.apiPayload;
  t._matchedId = hit.track.id;
  if (hit.track.artwork) t.artwork = hit.track.artwork;
  if (hit.track.artist && (!t.artist || SKIP_ARTISTS.includes(t.artist))) t.artist = hit.track.artist;
  if (hit.track.album) t.album = hit.track.album;
  if (hit.album?.artwork) item.album.artwork = hit.album.artwork;
  return item;
}

/** 内置曲库：匹配元数据 + 解析可播放音源 */
export async function resolveTrackBySearch(item) {
  if (!item?.track || item.track.local) return false;
  const matched = await matchTrackMetadata(item);
  if (!matched) return false;

  const source = await getMediaSource(item);
  if (!source?.url) return false;

  item.track.url = source.url;
  item.track.headers = source.headers || {};
  return true;
}

/** 拉取歌词：与播放共用 matchTrackMetadata 的同一条匹配结果 */
export async function getParsedLyricForItem(item) {
  if (!item?.track?.title) return null;

  const config = loadConfig();
  if (!config.enabled || !config.baseUrl) return null;

  await matchTrackMetadata(item);
  if (!item.track.platform || !item.track.id) return null;
  return getParsedLyric(item);
}
