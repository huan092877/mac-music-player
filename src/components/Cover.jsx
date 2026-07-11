import React from 'react';
import { useArtwork } from '../core/artwork.js';

/** 封面：优先显示真实封面图（自带 artwork 或按歌手/专辑名在线取），
 * 取不到时退回专辑主题色渐变 + 首字。
 * - item：队列项 {album, track}，自动按其专辑查真实封面
 * - artistName + albumTitle：查专辑封面
 * - 仅 artistName：查歌手照片 */
export default function Cover({ item, artistName, albumTitle, colors, seed, size, rounded = 14, className = '' }) {
  const ownArtwork = item?.track?.artwork || item?.album?.artwork || '';

  // 本地导入的文件没有可查询的专辑信息，跳过在线封面
  const isLocal = !!item?.track?.local;
  let kind = '';
  let name = '';
  let title = '';
  if (!ownArtwork && !isLocal) {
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
  const artwork = ownArtwork || fetched;

  const palette = colors || item?.album?.colors || ['#5E5CE6', '#BF5AF2'];
  const label = (seed || item?.album?.seed || item?.track?.title || '♪').slice(0, 1).toUpperCase();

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
