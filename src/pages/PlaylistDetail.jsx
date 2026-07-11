import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import Cover from '../components/Cover.jsx';
import TrackList from '../components/TrackList.jsx';
import { playlistById } from '../core/catalog.js';
import { usePlayer } from '../store/PlayerContext.jsx';

export default function PlaylistDetail() {
  const { id } = useParams();
  const playlist = playlistById[id];
  const { playQueue } = usePlayer();

  if (!playlist) return <Navigate to="/" replace />;

  return (
    <div className="gm-page">
      <header className="gm-detail-head">
        <Cover colors={playlist.colors} seed={playlist.seed} size={180} rounded={18}
          artistName={playlist.songs[0]?.album.artist} albumTitle={playlist.songs[0]?.album.title} />
        <div className="detail-meta">
          <span className="eyebrow">歌单</span>
          <h1>{playlist.title}</h1>
          <p>{playlist.subtitle} · {playlist.songs.length} 首 · {playlist.minutes} 分钟</p>
          <div className="detail-actions">
            <button className="gm-pill primary" onClick={() => playQueue(playlist.songs, 0)}>▶ 播放全部</button>
            <button className="gm-pill" onClick={() => {
              const shuffled = [...playlist.songs].sort(() => Math.random() - 0.5);
              playQueue(shuffled, 0);
            }}>⤨ 随机播放</button>
          </div>
        </div>
      </header>
      <TrackList items={playlist.songs} />
    </div>
  );
}
