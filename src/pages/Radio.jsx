import React from 'react';
import { stations } from '../core/catalog.js';
import { usePlayer } from '../store/PlayerContext.jsx';

/** 电台：点一下开播，整条队列循环放 */
export default function Radio() {
  const { playQueue, queue, playing } = usePlayer();

  return (
    <div className="gm-page">
      <h2 className="gm-page-title">电台</h2>
      <div className="gm-station-grid full">
        {stations.map((station) => {
          const live = playing && queue === station.songs;
          return (
            <button key={station.id} className="gm-station-card tall"
              style={{ background: `linear-gradient(130deg, ${station.colors[0]}, ${station.colors[1]})` }}
              onClick={() => playQueue(station.songs, 0)}>
              <div>
                <span className="station-live">{live ? '● 正在收听' : 'RADIO'}</span>
                <strong>{station.title}</strong>
                <p>{station.subtitle}</p>
              </div>
              <span className="station-play">▶</span>
            </button>
          );
        })}
      </div>
      <p className="gm-hint">电台会按台里的曲目顺序连续播放，可随时切换播放模式。</p>
    </div>
  );
}
