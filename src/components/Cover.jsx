import React from 'react';
import { useArtwork } from '../core/artwork.js';
import { mediaUrl } from '../core/media.js';

function hashText(text) {
  let hash = 2166136261 >>> 0;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function colorPair(seed) {
  const hash = hashText(seed || 'Cookie Music');
  const hue = hash % 360;
  const hue2 = (hue + 72 + ((hash >>> 8) % 96)) % 360;
  return [
    `hsl(${hue} 86% 58%)`,
    `hsl(${hue2} 84% 61%)`,
  ];
}

function firstGlyph(text) {
  const match = String(text || '♪').trim().match(/[\p{L}\p{N}]/u);
  return (match?.[0] || '♪').toUpperCase();
}

/** 封面：优先显示真实封面图（自带 artwork 或按歌手/专辑名在线取），
 * 取不到时退回专辑主题色渐变 + 首字。
 * - item：队列项 {album, track}，自动按其专辑查真实封面
 * - artistName + albumTitle：查专辑封面
 * - 仅 artistName：查歌手照片 */
export default function Cover({ item, artistName, albumTitle, colors, seed, size, rounded = 14, className = '' }) {
  const ownArtwork = item?.track?.artwork || item?.album?.artwork || '';
  const isFixedResource = item?.album?.id === 'music-master-fixed'
    || item?.album?.title === 'Music-master 固定资源'
    || item?.track?.album === 'Music-master 固定资源';

  // 本地导入的文件没有可查询的专辑信息，跳过在线封面
  const isLocal = !!item?.track?.local;
  let kind = '';
  let name = '';
  let title = '';
  if (!ownArtwork && !isLocal && !isFixedResource) {
    if (item?.track?.artist && item?.track?.title) {
      kind = 'track'; name = item.track.artist; title = item.track.title;
    } else if (item?.album?.artist && item?.album?.title) {
      kind = 'album'; name = item.album.artist; title = item.album.title;
    } else if (artistName && albumTitle) {
      kind = 'album'; name = artistName; title = albumTitle;
    } else if (artistName) {
      kind = 'artist'; name = artistName;
    }
  }
  const fetched = useArtwork(kind, name, title);
  const artwork = mediaUrl(ownArtwork || fetched);

  const fallbackSeed = seed || item?.track?.title || item?.album?.seed || item?.album?.title || 'Cookie Music';
  const palette = colors || (isFixedResource ? colorPair(fallbackSeed) : item?.album?.colors) || colorPair(fallbackSeed);
  const label = firstGlyph(seed || item?.track?.title || item?.album?.seed || item?.album?.title);

  const style = {
    width: size,
    height: size,
    borderRadius: rounded,
    background: artwork
      ? undefined
      : `linear-gradient(140deg, ${palette[0]}, ${palette[1] || palette[0]})`,
  };

  return (
    <div className={`gm-cover ${className}`} style={style}>
      {artwork
        ? <img src={artwork} alt="" loading="eager" draggable={false} />
        : <span className="gm-cover-glyph">{label}</span>}
    </div>
  );
}
