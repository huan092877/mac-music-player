import React from 'react';
import TrackList from '../components/TrackList.jsx';
import { allSongs } from '../core/catalog.js';
import { usePlayer } from '../store/PlayerContext.jsx';

export default function Songs() {
  const { playQueue } = usePlayer();

  return (
    <div className="gm-page">
      <div className="gm-page-title-row">
        <h2 className="gm-page-title">歌曲</h2>
        <div className="detail-actions">
          <button className="gm-pill primary" onClick={() => playQueue(allSongs, 0)}>▶ 播放全部</button>
          <button className="gm-pill" onClick={() => {
            const shuffled = [...allSongs].sort(() => Math.random() - 0.5);
            playQueue(shuffled, 0);
          }}>⤨ 随机播放</button>
        </div>
      </div>
      <TrackList items={allSongs} />
    </div>
  );
}
