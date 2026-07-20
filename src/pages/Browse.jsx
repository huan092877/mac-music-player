import React from 'react';
import { Link } from 'react-router-dom';
import Cover from '../components/Cover.jsx';
import { playlists, albums, artists, stations, videos, makeItem } from '../core/catalog.js';
import { mediaUrl } from '../core/media.js';
import { usePlayer } from '../store/PlayerContext.jsx';

/** 浏览：曲库全景（歌单 / 专辑 / 歌手 / 电台入口） */
export default function Browse() {
  const { playQueue } = usePlayer();

  return (
    <div className="gm-page">
      <h2 className="gm-page-title">浏览</h2>

      <section className="gm-section">
        <div className="section-head">
          <h3>精选歌单</h3>
        </div>
        <div className="gm-grid">
          {playlists.map((p) => (
            <Link key={p.id} to={`/playlist/${p.id}`} className="gm-card">
              <div className="card-cover">
                <Cover colors={p.colors} seed={p.seed} rounded={12}
                  artistName={p.songs[0]?.album.artist} albumTitle={p.songs[0]?.album.title} />
                <button className="card-play" title="播放全部"
                  onClick={(event) => { event.preventDefault(); playQueue(p.songs, 0); }}>▶</button>
                <span className="card-count">{p.songs.length} 首</span>
              </div>
              <strong>{p.title}</strong>
              <small>{p.subtitle}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="gm-section">
        <div className="section-head">
          <h3>全部专辑</h3>
          <Link className="gm-link" to="/albums">查看全部 ›</Link>
        </div>
        <div className="gm-grid">
          {albums.slice(0, 5).map((a) => (
            <Link key={a.id} to={`/album/${a.id}`} className="gm-card">
              <div className="card-cover">
                <Cover colors={a.colors} seed={a.seed} rounded={12}
                  artistName={a.artist} albumTitle={a.title} />
                <button className="card-play" title="播放专辑"
                  onClick={(event) => {
                    event.preventDefault();
                    playQueue(a.tracks.map((t) => makeItem(a, t)), 0);
                  }}>▶</button>
              </div>
              <strong>{a.title}</strong>
              <small>{a.artist} · {a.year}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="gm-section">
        <div className="section-head">
          <h3>歌手</h3>
          <Link className="gm-link" to="/artists">查看全部 ›</Link>
        </div>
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
      </section>

      <section className="gm-section">
        <div className="section-head">
          <h3>MV</h3>
          <Link className="gm-link" to="/videos">查看全部 ›</Link>
        </div>
        <div className="gm-video-grid compact">
          {videos.slice(0, 8).map((video) => (
            <Link key={video.id} to="/videos" className="gm-video-card">
              <span className="video-thumb">
                <img src={mediaUrl(video.poster)} alt="" loading="eager" draggable={false} />
                <span className="video-play">▶</span>
                <span className="video-badge">{(video.format || 'mv').toUpperCase()}</span>
              </span>
              <strong>{video.title}</strong>
              <small>{video.album || video.artist} · 本地 MV</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="gm-section">
        <div className="section-head">
          <h3>电台</h3>
          <Link className="gm-link" to="/radio">查看全部 ›</Link>
        </div>
        <div className="gm-station-grid">
          {stations.slice(0, 2).map((s) => (
            <button key={s.id} className="gm-station-card"
              style={{ background: `linear-gradient(120deg, ${s.colors[0]}, ${s.colors[1]})` }}
              onClick={() => playQueue(s.songs, 0)}>
              <div>
                <strong>{s.title}</strong>
                <p>{s.subtitle}</p>
              </div>
              <span className="station-play">▶</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
