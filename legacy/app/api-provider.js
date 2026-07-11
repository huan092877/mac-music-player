/* GuoMusic macOS — API music provider inspired by MusicFree's source contract */
(function () {
  const DEFAULT_ENDPOINTS = {
    search: '/api/search',
    mediaSource: '/api/media-source',
    lyric: '/api/lyric',
  };

  const LS_KEY = 'gm-api-provider-config-v1';
  const DEFAULT_CONFIG = {
    enabled: false,
    baseUrl: '',
    platform: 'api',
    endpoints: DEFAULT_ENDPOINTS,
    quality: 'standard',
  };

  function normalizeBaseUrl(baseUrl) {
    return String(baseUrl || '').trim().replace(/\/+$/, '');
  }

  function joinUrl(baseUrl, path) {
    if (/^https?:\/\//i.test(path)) return path;
    const normalizedBase = normalizeBaseUrl(baseUrl);
    const normalizedPath = String(path || '').startsWith('/') ? path : `/${path || ''}`;
    return `${normalizedBase}${normalizedPath}`;
  }

  function loadConfig() {
    try {
      return { ...DEFAULT_CONFIG, ...(JSON.parse(localStorage.getItem(LS_KEY)) || {}) };
    } catch (e) {
      return { ...DEFAULT_CONFIG };
    }
  }

  function saveConfig(config) {
    const next = {
      ...DEFAULT_CONFIG,
      ...config,
      baseUrl: normalizeBaseUrl(config.baseUrl),
      endpoints: { ...DEFAULT_ENDPOINTS, ...(config.endpoints || {}) },
    };
    localStorage.setItem(LS_KEY, JSON.stringify(next));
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

  function normalizeSong(raw, index, platform) {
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
        dur: seconds ? window.GM_EXTRA.clockFmt(seconds) : durationText,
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

  async function search(keyword, options = {}) {
    const config = { ...loadConfig(), ...options.config };
    if (!config.enabled || !config.baseUrl || !keyword) return [];

    const url = new URL(joinUrl(config.baseUrl, config.endpoints.search));
    url.searchParams.set('keyword', keyword);
    url.searchParams.set('type', 'music');
    url.searchParams.set('page', String(options.page || 1));
    const payload = await requestJson(url.toString());
    return normalizeSearchPayload(payload, config.platform || 'api');
  }

  async function getMediaSource(item, quality) {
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

  async function getLyric(item) {
    const config = loadConfig();
    const track = item?.track || item;
    if (!config.enabled || !config.baseUrl || !track?.id) return null;
    const url = new URL(joinUrl(config.baseUrl, config.endpoints.lyric));
    url.searchParams.set('id', track.id);
    url.searchParams.set('platform', track.platform || config.platform || 'api');
    return requestJson(url.toString()).catch(() => null);
  }

  window.GM_API_PROVIDER = {
    loadConfig,
    saveConfig,
    search,
    getMediaSource,
    getLyric,
    normalizeSong,
  };
})();
