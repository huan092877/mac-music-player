import React from 'react';
import { ranks } from '../core/catalog.js';
import { usePlayer } from '../store/PlayerContext.jsx';

export default function Rank() {
  const { playQueue, playItem, current, playing } = usePlayer();

  return (
    <div className="gm-page">
      <h2 className="gm-page-title">排行榜</h2>
      <div className="gm-rank-grid">
        {ranks.map((rank) => (
          <section key={rank.id} className="gm-rank-card">
            <header className="rank-head"
              style={{ background: `linear-gradient(120deg, ${rank.colors[0]}, ${rank.colors[1]})` }}>
              <div>
                <h3>{rank.title}</h3>
                <p>{rank.subtitle}</p>
              </div>
              <button className="rank-play" title="播放榜单"
                onClick={() => playQueue(rank.songs, 0)}>▶</button>
            </header>
            <div className="rank-body">
              {rank.songs.slice(0, 8).map((item, index) => {
                const active = current && item.track.id === current.track.id;
                return (
                  <button key={`${item.track.id}-${index}`}
                    className={`rank-row ${active ? 'active' : ''}`}
                    onClick={() => playItem(item, rank.songs)}>
                    <span className={`rank-num n${index + 1}`}>{index + 1}</span>
                    <span className="title-text">
                      <strong>{item.track.title}</strong>
                      <small>{item.track.artist || item.album.artist}</small>
                    </span>
                    <span className="row-side">{active && playing ? '♫' : item.track.dur}</span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
