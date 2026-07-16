import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Cover from '../components/Cover.jsx';
import {
  banners,
  playlists,
  albums,
  allSongs,
  newReleaseSongs,
  makeItem,
  playlistById,
  albumById,
} from '../core/catalog.js';
import { usePlayer } from '../store/PlayerContext.jsx';
import { useUser, favKey } from '../store/UserContext.jsx';
import * as apiProvider from '../core/apiProvider.js';
import { getArtwork } from '../core/artwork.js';

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** 猜你喜欢：用「我喜欢的歌手」和「最近搜索词」当种子，
 * API 可用时在线搜相关歌曲，否则从本地曲库匹配。
 * 先攒一个候选池，「换一批」从池里重新抽 9 首。 */
function GuessYouLike() {
  const { favorites, searches } = useUser();
  const { playQueue } = usePlayer();
  const [pool, setPool] = React.useState([]);
  const [items, setItems] = React.useState([]);
  const [source, setSource] = React.useState('');
  const [seedTick, setSeedTick] = React.useState(0);

  const seeds = React.useMemo(() => {
    // 喜欢次数最多的歌手在前
    const artistCount = new Map();
    favorites.forEach((item) => {
      const artist = (item.track.artist || item.album.artist || '').split(/\s*[/、]\s*/)[0];
      if (artist) artistCount.set(artist, (artistCount.get(artist) || 0) + 1);
    });
    const topArtists = [...artistCount.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);
    const merged = [...new Set([...topArtists, ...searches])];
    // 换一批时轮换种子，让推荐来源也跟着变
    const offset = merged.length > 3 ? (seedTick * 2) % merged.length : 0;
    return [...merged.slice(offset), ...merged.slice(0, offset)].slice(0, 3);
  }, [favorites, searches, seedTick]);

  React.useEffect(() => {
    if (!seeds.length) {
      setPool([]);
      setItems([]);
      return undefined;
    }

    const favKeys = new Set(favorites.map(favKey));
    const config = apiProvider.loadConfig();
    let cancelled = false;

    if (config.enabled && config.baseUrl) {
      setSource('在线推荐');
      Promise.all(seeds.slice(0, 2).map((seed) =>
        apiProvider.search(seed, { config }).catch(() => ({ items: [] }))))
        .then((results) => {
          if (cancelled) return;
          const merged = [];
          const seen = new Set();
          results.forEach((result) => {
            result.items.forEach((item) => {
              const key = favKey(item);
              if (seen.has(key) || favKeys.has(key)) return;
              seen.add(key);
              merged.push(item);
            });
          });
          setPool(merged);
          setItems(shuffle(merged).slice(0, 9));
        });
    } else {
      setSource('来自本地曲库');
      const matched = allSongs.filter((item) => {
        if (favKeys.has(favKey(item))) return false;
        const text = `${item.track.title} ${item.track.artist || item.album.artist} ${item.album.title}`;
        return seeds.some((seed) => text.includes(seed));
      });
      setPool(matched);
      setItems(shuffle(matched).slice(0, 9));
    }

    return () => { cancelled = true; };
  }, [seeds, favorites]);

  function refresh() {
    if (pool.length > 9) {
      setItems(shuffle(pool).slice(0, 9));
    } else {
      // 候选不够时轮换种子重新拉一批
      setSeedTick((t) => t + 1);
    }
  }

  if (!seeds.length || !items.length) return null;

  return (
    <section className="gm-section">
      <div className="section-head">
        <h3>猜你喜欢</h3>
        <div className="section-head-side">
          <span className="gm-link">{source} · 根据你的喜欢和搜索生成</span>
          <button className="gm-pill" onClick={refresh}>⟳ 换一批</button>
        </div>
      </div>
      <div className="gm-newsongs">
        {items.map((item, index) => (
          <button key={`${favKey(item)}-${index}`} className="newsong-row"
            onClick={() => playQueue(items, index)}>
            <Cover item={item} size={48} rounded={10} />
            <span className="title-text">
              <strong>{item.track.title}</strong>
              <small>{item.track.artist || item.album.artist}</small>
            </span>
            <span className="row-side">{item.track.dur === '0:00' ? '--:--' : item.track.dur}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Banner() {
  const navigate = useNavigate();
  const { playQueue } = usePlayer();
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % banners.length), 5000);
    return () => clearInterval(timer);
  }, []);

  function open(banner) {
    if (banner.playlistId) {
      const playlist = playlistById[banner.playlistId];
      playQueue(playlist.songs, 0);
      navigate(`/playlist/${banner.playlistId}`);
    } else if (banner.albumId) {
      const albumData = albumById[banner.albumId];
      playQueue(albumData.tracks.map((t) => makeItem(albumData, t)), 0);
      navigate(`/album/${banner.albumId}`);
    }
  }

  return (
    <div className="gm-banner">
      {banners.map((banner, i) => (
        <div key={banner.id}
          className={`banner-slide ${i === index ? 'active' : ''}`}
          style={{ background: `linear-gradient(120deg, ${banner.colors[0]}, ${banner.colors[1]})` }}
          onClick={() => open(banner)} role="button">
          <div className="banner-text">
            <span className="eyebrow">{banner.eyebrow}</span>
            <h2>{banner.title}</h2>
            <p>{banner.subtitle}</p>
          </div>
          <span className="banner-play">▶</span>
        </div>
      ))}
      <div className="banner-dots">
        {banners.map((banner, i) => (
          <button key={banner.id} className={i === index ? 'active' : ''}
            onClick={() => setIndex(i)} aria-label={banner.title} />
        ))}
      </div>
    </div>
  );
}

function PlaylistCard({ playlist }) {
  const { playQueue } = usePlayer();
  return (
    <Link to={`/playlist/${playlist.id}`} className="gm-card">
      <div className="card-cover">
        <Cover colors={playlist.colors} seed={playlist.seed} rounded={12}
          artistName={playlist.songs[0]?.album.artist} albumTitle={playlist.songs[0]?.album.title} />
        <button className="card-play" title="播放全部"
          onClick={(event) => { event.preventDefault(); playQueue(playlist.songs, 0); }}>▶</button>
        <span className="card-count">{playlist.songs.length} 首</span>
      </div>
      <strong>{playlist.title}</strong>
      <small>{playlist.subtitle}</small>
    </Link>
  );
}

function AlbumCard({ albumData }) {
  const { playQueue } = usePlayer();
  return (
    <Link to={`/album/${albumData.id}`} className="gm-card">
      <div className="card-cover">
        <Cover colors={albumData.colors} seed={albumData.seed} rounded={12}
          artistName={albumData.artist} albumTitle={albumData.title} />
        <button className="card-play" title="播放专辑"
          onClick={(event) => {
            event.preventDefault();
            playQueue(albumData.tracks.map((t) => makeItem(albumData, t)), 0);
          }}>▶</button>
      </div>
      <strong>{albumData.title}</strong>
      <small>{albumData.artist} · {albumData.year}</small>
    </Link>
  );
}

function DailyRecommendation() {
  const { playQueue } = usePlayer();
  const today = React.useMemo(() => {
    const now = new Date();
    return `${now.getMonth() + 1}.${now.getDate()}`;
  }, []);
  const dailyItems = React.useMemo(() => {
    const seeds = [
      ...playlists[0].songs.slice(0, 4),
      ...newReleaseSongs.slice(0, 3),
      ...playlists[2].songs.slice(0, 2),
    ];
    const seen = new Set();
    return seeds.filter((item) => {
      const key = favKey(item);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 6);
  }, []);

  return (
    <section className="daily-rec-card">
      <div className="daily-rec-glow" />
      <div className="daily-rec-main">
        <span className="daily-kicker">DAILY MIX · {today}</span>
        <h2>今日为你调好一杯歌</h2>
        <p>把华语热歌、新歌首发和轻松听感揉在一起，打开就是今天的第一口旋律。</p>
        <div className="daily-actions">
          <button type="button" className="gm-pill primary" onClick={() => playQueue(dailyItems, 0)}>播放今日推荐 ▶</button>
          <span>{dailyItems.length} 首 · 约 24 分钟</span>
        </div>
      </div>
      <div className="daily-rec-stack">
        {dailyItems.slice(0, 4).map((item, index) => (
          <button
            type="button"
            key={`${favKey(item)}-${index}`}
            className="daily-track"
            onClick={() => playQueue(dailyItems, index)}
          >
            <Cover item={item} size={52} rounded={14} />
            <span>
              <strong>{item.track.title}</strong>
              <small>{item.track.artist || item.album.artist}</small>
            </span>
            <em>{String(index + 1).padStart(2, '0')}</em>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function Discover() {
  const { playQueue } = usePlayer();
  const fallbackNewSongs = React.useMemo(() => newReleaseSongs.slice(0, 9), []);
  const [newSongs, setNewSongs] = React.useState([]);
  const [newSongsReady, setNewSongsReady] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    setNewSongsReady(false);
    Promise.all(fallbackNewSongs.map(async (item) => {
      const artwork = await getArtwork('track', item.track.artist, item.track.title);
      return artwork
        ? {
          album: { ...item.album, artwork },
          track: { ...item.track, artwork },
        }
        : item;
    })).then((items) => {
      if (!cancelled) {
        setNewSongs(items);
        setNewSongsReady(true);
      }
    });
    return () => { cancelled = true; };
  }, [fallbackNewSongs]);

  return (
    <div className="gm-page">
      <Banner />

      <DailyRecommendation />

      <GuessYouLike />

      <section className="gm-section">
        <div className="section-head">
          <h3>推荐歌单</h3>
          <button className="gm-link" onClick={() => playQueue(playlists[0].songs, 0)}>播放全部 ▶</button>
        </div>
        <div className="gm-grid">
          {playlists.map((p) => <PlaylistCard key={p.id} playlist={p} />)}
        </div>
      </section>

      <section className="gm-section">
        <div className="section-head">
          <h3>新歌首发</h3>
          <div className="section-head-side">
            <span className="gm-link">国内外新歌混合推荐</span>
            <button className="gm-link" disabled={!newSongsReady}
              onClick={() => playQueue(newSongs, 0)}>播放全部 ▶</button>
          </div>
        </div>
        <div className="gm-newsongs">
          {newSongsReady ? newSongs.map((item, index) => (
            <button key={`${item.album.id}-${item.track.n}`} className="newsong-row"
              onClick={() => playQueue(newSongs, index)}>
              <Cover item={item} size={48} rounded={10} />
              <span className="title-text">
                <strong>{item.track.title}</strong>
                <small>{item.track.artist || item.album.artist} · {item.track.region}</small>
              </span>
              <span className="row-side">{item.track.dur}</span>
            </button>
          )) : <div className="gm-empty">正在加载新歌封面…</div>}
        </div>
      </section>

      <section className="gm-section">
        <div className="section-head"><h3>热门专辑</h3></div>
        <div className="gm-grid">
          {albums.slice(0, 5).map((a) => <AlbumCard key={a.id} albumData={a} />)}
        </div>
      </section>
    </div>
  );
}
