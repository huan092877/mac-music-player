import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import Cover from '../components/Cover.jsx';
import TrackList from '../components/TrackList.jsx';
import { albumById, makeItem, durToSec } from '../core/catalog.js';
import { usePlayer } from '../store/PlayerContext.jsx';

export default function AlbumDetail() {
  const { id } = useParams();
  const albumData = albumById[id];
  const { playQueue } = usePlayer();

  const items = React.useMemo(
    () => (albumData ? albumData.tracks.map((t) => makeItem(albumData, t)) : []),
    [albumData],
  );

  if (!albumData) return <Navigate to="/" replace />;

  const minutes = Math.round(items.reduce((s, x) => s + durToSec(x.track.dur), 0) / 60);

  return (
    <div className="gm-page">
      <header className="gm-detail-head">
        <Cover colors={albumData.colors} seed={albumData.seed} size={180} rounded={18}
          artistName={albumData.artist} albumTitle={albumData.title} />
        <div className="detail-meta">
          <span className="eyebrow">专辑 · {albumData.year}</span>
          <h1>{albumData.title}</h1>
          <p>{albumData.artist} · {items.length} 首 · {minutes} 分钟</p>
          <div className="detail-actions">
            <button className="gm-pill primary" onClick={() => playQueue(items, 0)}>▶ 播放全部</button>
          </div>
        </div>
      </header>
      <TrackList items={items} showAlbum={false} showCover={false} />
    </div>
  );
}
