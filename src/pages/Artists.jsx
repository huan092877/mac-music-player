import React from 'react';
import { Link } from 'react-router-dom';
import Cover from '../components/Cover.jsx';
import { artists } from '../core/catalog.js';

export default function Artists() {
  return (
    <div className="gm-page">
      <h2 className="gm-page-title">歌手</h2>
      <div className="gm-artist-grid">
        {artists.map((ar) => (
          <Link key={ar.id} to={`/artist/${ar.id}`} className="gm-artist-card">
            <Cover colors={ar.colors} seed={ar.name} rounded={999} className="artist-avatar"
              artistName={ar.name} />
            <strong>{ar.name}</strong>
            <small>{ar.albums.length} 张专辑</small>
          </Link>
        ))}
      </div>
    </div>
  );
}
