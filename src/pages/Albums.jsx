import React from 'react';
import { Link } from 'react-router-dom';
import Cover from '../components/Cover.jsx';
import { albums, makeItem } from '../core/catalog.js';
import { usePlayer } from '../store/PlayerContext.jsx';

export default function Albums() {
  const { playQueue } = usePlayer();

  return (
    <div className="gm-page">
      <h2 className="gm-page-title">专辑</h2>
      <div className="gm-grid">
        {albums.map((a) => (
          <Link key={a.id} to={`/album/${a.id}`} className="gm-card">
            <div className="card-cover">
              <Cover colors={a.colors} seed={a.seed} rounded={12}
                artistName={a.artist} albumTitle={a.title} />
              <button className="card-play" title="播放专辑"
                onClick={(event) => {
                  event.preventDefault();
                  playQueue(a.tracks.map((t) => makeItem(a, t)), 0);
                }}>▶</button>
              <span className="card-count">{a.tracks.length} 首</span>
            </div>
            <strong>{a.title}</strong>
            <small>{a.artist} · {a.year}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}
