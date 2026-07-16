/* Cookie Music — 真实封面/歌手照片服务
 * 专辑封面走 iTunes Search API，歌手照片走 Deezer（都支持 JSONP，无需密钥）。
 * 结果缓存到 localStorage，同一查询只发一次请求。 */
import React from 'react';
import { artists } from './catalog.js';

const CACHE_KEY = 'gm-artwork-cache-v2';

/* 中文歌手名 → 国际通用名，海外图片源匹配更准 */
const ARTIST_ALIAS = {};
artists.forEach((ar) => { if (ar.alias) ARTIST_ALIAS[ar.name] = ar.alias; });

let memCache = null;
function cache() {
  if (!memCache) {
    try {
      memCache = JSON.parse(localStorage.getItem(CACHE_KEY)) || {};
    } catch (e) {
      memCache = {};
    }
  }
  return memCache;
}

function persistCache() {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(memCache));
  } catch (e) { /* 存储满时忽略 */ }
}

let jsonpSeq = 0;
/** file:// 与 http:// 下都可用的跨域请求（iTunes/Deezer 均支持 callback 参数） */
function jsonp(url, timeout = 8000) {
  return new Promise((resolve, reject) => {
    const cbName = `__gmJsonp${Date.now()}_${jsonpSeq++}`;
    const script = document.createElement('script');
    const cleanup = () => {
      delete window[cbName];
      script.remove();
    };
    const timer = setTimeout(() => { cleanup(); reject(new Error('jsonp timeout')); }, timeout);
    window[cbName] = (data) => { clearTimeout(timer); cleanup(); resolve(data); };
    script.onerror = () => { clearTimeout(timer); cleanup(); reject(new Error('jsonp failed')); };
    script.src = `${url}${url.includes('?') ? '&' : '?'}callback=${cbName}`;
    document.head.appendChild(script);
  });
}

function upscale(itunesUrl) {
  return itunesUrl ? itunesUrl.replace('100x100', '600x600') : '';
}

async function fetchAlbumArt(artist, title) {
  const term = encodeURIComponent(`${artist} ${title}`);
  const data = await jsonp(
    `https://itunes.apple.com/search?term=${term}&country=cn&media=music&entity=album&limit=1`,
  );
  return upscale(data?.results?.[0]?.artworkUrl100);
}

async function fetchTrackArt(artist, title) {
  const term = encodeURIComponent(`${artist} ${title}`);
  const data = await jsonp(
    `https://itunes.apple.com/search?term=${term}&country=cn&media=music&entity=song&limit=1`,
  );
  return upscale(data?.results?.[0]?.artworkUrl100);
}

/** Deezer 没有照片的歌手会返回空 md5 的占位图（…/images/artist//…） */
function isDeezerPlaceholder(url) {
  return !url || url.includes('/artist//');
}

async function fetchArtistArt(name) {
  // 先用国际通用名查，再用原名兜底；结果名对不上（比如同名近似乐队）则丢弃
  const candidates = [...new Set([ARTIST_ALIAS[name], name].filter(Boolean))];
  for (const query of candidates) {
    try {
      const data = await jsonp(
        `https://api.deezer.com/search/artist?q=${encodeURIComponent(query)}&limit=1&output=jsonp`,
      );
      const hit = data?.data?.[0];
      const pic = hit?.picture_big || hit?.picture_medium;
      const nameMatches = hit?.name
        && hit.name.toLowerCase().replace(/\s+/g, '') === query.toLowerCase().replace(/\s+/g, '');
      if (nameMatches && !isDeezerPlaceholder(pic)) return pic;
    } catch (e) { /* Deezer 不可达时尝试下一个候选 */ }
  }
  const data = await jsonp(
    `https://itunes.apple.com/search?term=${encodeURIComponent(name)}&country=cn&media=music&entity=album&attribute=artistTerm&limit=1`,
  );
  return upscale(data?.results?.[0]?.artworkUrl100);
}

const pending = new Map();

/** kind: 'track' / 'album'（artist + title）或 'artist'（仅 name） */
export function getArtwork(kind, name, title) {
  const key = kind === 'track' ? `track:${name}:${title}`
    : kind === 'album' ? `album:${name}:${title}`
      : `artist:${name}`;
  const cached = cache()[key];
  if (cached !== undefined) return Promise.resolve(cached);
  if (pending.has(key)) return pending.get(key);

  const task = (kind === 'track' ? fetchTrackArt(name, title)
    : kind === 'album' ? fetchAlbumArt(name, title)
      : fetchArtistArt(name))
    .then((url) => {
      cache()[key] = url || '';
      persistCache();
      return url || '';
    })
    .catch(() => '') // 失败不写缓存，下次启动可重试
    .finally(() => pending.delete(key));
  pending.set(key, task);
  return task;
}

/** React Hook：返回真实封面 URL，取不到时为 ''（沿用渐变兜底） */
export function useArtwork(kind, name, title) {
  const cacheKey = kind && name
    ? (kind === 'track' ? `track:${name}:${title}`
      : kind === 'album' ? `album:${name}:${title}`
        : `artist:${name}`)
    : '';
  const [url, setUrl] = React.useState(() => (cacheKey ? cache()[cacheKey] || '' : ''));

  React.useEffect(() => {
    if (!cacheKey) {
      setUrl('');
      return undefined;
    }
    setUrl(cache()[cacheKey] || '');
    let cancelled = false;
    getArtwork(kind, name, title).then((result) => {
      if (!cancelled) setUrl(result);
    });
    return () => { cancelled = true; };
  }, [cacheKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return cacheKey ? url : '';
}
