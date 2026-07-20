const MEDIA_PREFIX = '/media/';
const MEDIA_PROTOCOL = 'cookie-media://media/';

export function mediaUrl(url) {
  if (!url || typeof url !== 'string' || !url.startsWith(MEDIA_PREFIX)) return url;
  if (typeof window !== 'undefined' && window.GuoMusicClient?.isElectron) {
    return `${MEDIA_PROTOCOL}${url.slice(MEDIA_PREFIX.length)}`;
  }
  return url;
}
