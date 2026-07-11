import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import Cover from '../components/Cover.jsx';
import TrackList from '../components/TrackList.jsx';
import { artists, allSongs, makeItem } from '../core/catalog.js';
import { usePlayer } from '../store/PlayerContext.jsx';

export default function ArtistDetail() {
  const { id } = useParams();
  const artist = artists.find((ar) => ar.id === id);
  const { playQueue } = usePlayer();

  const songs = React.useMemo(
    () => (artist ? allSongs.filter((item) => item.album.artist === artist.name) : []),
    [artist],
  );

  if (!artist) return <Navigate to="/artists" replace />;

  return (
    <div className="gm-page">
      <header className="gm-detail-head">
        <Cover colors={artist.colors} seed={artist.name} size={180} rounded={999}
          artistName={artist.name} />
        <div className="detail-meta">
          <span className="eyebrow">歌手</span>
          <h1>{artist.name}</h1>
          <p>{artist.albums.length} 张专辑 · {songs.length} 首歌</p>
          <div className="detail-actions">
            <button className="gm-pill primary" onClick={() => playQueue(songs, 0)}>▶ 播放全部</button>
            <button className="gm-pill" onClick={() => {
              const shuffled = [...songs].sort(() => Math.random() - 0.5);
              playQueue(shuffled, 0);
            }}>⤨ 随机播放</button>
          </div>
        </div>
      </header>

      <section className="gm-section">
        <div className="section-head"><h3>专辑</h3></div>
        <div className="gm-grid">
          {artist.albums.map((a) => (
            <Link key={a.id} to={`/album/${a.id}`} className="gm-card">
              <div className="card-cover">
                <Cover colors={a.colors} seed={a.seed} rounded={12}
                  artistName={a.artist || artist.name} albumTitle={a.title} />
                <button className="card-play" title="播放专辑"
                  onClick={(event) => {
                    event.preventDefault();
                    playQueue(a.tracks.map((t) => makeItem(a, t)), 0);
                  }}>▶</button>
              </div>
              <strong>{a.title}</strong>
              <small>{a.year}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="gm-section">
        <div className="section-head"><h3>全部歌曲</h3></div>
        <TrackList items={songs} />
      </section>
    </div>
  );
}
