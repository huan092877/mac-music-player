import React from 'react';
import { videos, videoAlbums } from '../core/catalog.js';
import { usePlayer } from '../store/PlayerContext.jsx';

const HIDDEN_FIXED_VIDEOS_KEY = 'gm-hidden-fixed-videos';
const MV_ALBUM_KEY = 'gm-mv-album-filter-v1';
const MV_AUTOPLAY_KEY = 'gm-mv-autoplay-v1';

function readHiddenFixedVideos() {
  try {
    return JSON.parse(localStorage.getItem(HIDDEN_FIXED_VIDEOS_KEY) || '[]');
  } catch {
    return [];
  }
}

function readAlbumFilter() {
  try {
    return localStorage.getItem(MV_ALBUM_KEY) || 'all';
  } catch {
    return 'all';
  }
}

function readAutoplay() {
  try {
    const value = localStorage.getItem(MV_AUTOPLAY_KEY);
    if (value === null) return true;
    return value === '1';
  } catch {
    return true;
  }
}

function formatSize(bytes) {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function mediaUrl(url) {
  if (!url || !url.startsWith('/media/')) return url;
  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    return `.${url}`;
  }
  return url;
}

function canPlayInApp(video) {
  if (!video?.url) return false;
  if (typeof video.inAppPlayable === 'boolean') return video.inAppPlayable;
  const format = String(video.format || '').toLowerCase();
  return ['mp4', 'webm', 'mov', 'm4v'].includes(format);
}

function canPlayVideo(video) {
  return canPlayInApp(video);
}

function VideoCard({ video, active, onSelect, onDelete }) {
  const configured = video.configured !== false && !!video.url;
  const inApp = canPlayInApp(video);
  const playable = canPlayVideo(video);

  return (
    <div className={`gm-video-card ${active ? 'active' : ''}`}>
      <button
        type="button"
        className="video-card-main"
        onClick={() => onSelect(video)}
        disabled={!configured || !playable}
        title={
          !configured ? '资源未配置'
            : inApp ? `播放 ${video.title}`
            : '需先转换为 MP4'
        }
      >
        <span className="video-thumb">
          <img src={mediaUrl(video.poster || '/media/posters/music-master.svg')} alt="" loading="lazy" draggable={false} />
          <span className="video-play">{playable ? '▶' : '…'}</span>
          <span className="video-badge">{inApp ? (video.format || 'mp4').toUpperCase() : '待转换'}</span>
        </span>
        <strong>{video.trackNo ? `${String(video.trackNo).padStart(2, '0')}. ${video.title}` : video.title}</strong>
        <small>{video.album || video.artist} · {formatSize(video.size)}</small>
      </button>
      <button type="button" className="video-delete" onClick={() => onDelete(video)}>隐藏</button>
    </div>
  );
}

export default function Videos() {
  const { playing, setPlaying } = usePlayer();
  const videoRef = React.useRef(null);
  const [hiddenVideos, setHiddenVideos] = React.useState(() => readHiddenFixedVideos());
  const [albumFilter, setAlbumFilter] = React.useState(readAlbumFilter);
  const [query, setQuery] = React.useState('');
  const [autoplayNext, setAutoplayNext] = React.useState(readAutoplay);
  const [playError, setPlayError] = React.useState('');

  const hiddenSet = React.useMemo(() => new Set(hiddenVideos), [hiddenVideos]);
  const visibleVideos = React.useMemo(
    () => videos.filter((video) => !hiddenSet.has(video.id)),
    [hiddenSet],
  );

  const filteredVideos = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return visibleVideos.filter((video) => {
      if (albumFilter !== 'all' && video.album !== albumFilter) return false;
      if (!q) return true;
      return [video.title, video.album, video.artist]
        .filter(Boolean)
        .some((text) => String(text).toLowerCase().includes(q));
    });
  }, [visibleVideos, albumFilter, query]);

  const embeddedVideos = React.useMemo(
    () => filteredVideos.filter((video) => video.configured !== false && video.url && canPlayInApp(video)),
    [filteredVideos],
  );
  const playableVideos = React.useMemo(
    () => filteredVideos.filter((video) => video.configured !== false && video.url && canPlayVideo(video)),
    [filteredVideos],
  );

  const [currentId, setCurrentId] = React.useState(playableVideos[0]?.id || filteredVideos[0]?.id);
  const current = playableVideos.find((video) => video.id === currentId)
    || playableVideos[0]
    || filteredVideos[0]
    || visibleVideos[0];
  const configured = current?.configured !== false && !!current?.url;
  const inApp = canPlayInApp(current);
  const currentIndex = playableVideos.findIndex((video) => video.id === current?.id);
  const pendingConvert = visibleVideos.filter((v) => v.needsConvert || !canPlayInApp(v)).length;

  React.useEffect(() => {
    if (current && !canPlayVideo(current) && playableVideos[0]) {
      setCurrentId(playableVideos[0].id);
    }
  }, [current, playableVideos]);

  React.useEffect(() => {
    setPlayError('');
  }, [currentId]);

  function pauseMusic() {
    if (playing) setPlaying(false);
  }

  function playCurrent(video = current) {
    if (!video?.url || !canPlayInApp(video)) return;
    pauseMusic();
    setPlayError('');
    setCurrentId(video.id);
    requestAnimationFrame(() => {
      const el = videoRef.current;
      if (el) {
        el.play().catch(() => {
          setPlayError('播放失败，请确认已转换为 MP4 并重新扫描目录。');
        });
      }
    });
  }

  function selectVideo(video) {
    if (!canPlayInApp(video)) return;
    playCurrent(video);
  }

  function playRelative(offset) {
    if (currentIndex < 0 || playableVideos.length < 2) return;
    const next = playableVideos[(currentIndex + offset + playableVideos.length) % playableVideos.length];
    if (next) selectVideo(next);
  }

  function deleteVideo(video) {
    if (!window.confirm(`隐藏「${video.title}」？不会删除磁盘文件。`)) return;
    const next = [...new Set([...hiddenVideos, video.id])];
    setHiddenVideos(next);
    localStorage.setItem(HIDDEN_FIXED_VIDEOS_KEY, JSON.stringify(next));
    if (currentId === video.id) {
      const nextVideo = playableVideos.find((item) => item.id !== video.id)
        || filteredVideos.find((item) => item.id !== video.id);
      setCurrentId(nextVideo?.id);
    }
  }

  function restoreVideos() {
    setHiddenVideos([]);
    localStorage.removeItem(HIDDEN_FIXED_VIDEOS_KEY);
    setCurrentId(videos.find((v) => canPlayVideo(v))?.id || videos[0]?.id);
  }

  function changeAlbum(nextAlbum) {
    setAlbumFilter(nextAlbum);
    localStorage.setItem(MV_ALBUM_KEY, nextAlbum);
  }

  function toggleAutoplay() {
    setAutoplayNext((prev) => {
      const next = !prev;
      localStorage.setItem(MV_AUTOPLAY_KEY, next ? '1' : '0');
      return next;
    });
  }

  function onVideoEnded() {
    if (!autoplayNext || currentIndex < 0) return;
    const next = playableVideos[currentIndex + 1];
    if (next) selectVideo(next);
  }

  function onVideoError() {
    setPlayError('视频加载失败。若仍是 MKV，请先运行 npm run videos:convert 转为 MP4。');
  }

  const albumOptions = [
    { name: 'all', label: '全部专辑', count: visibleVideos.length, poster: videoAlbums[0]?.poster },
    ...videoAlbums.map((album) => ({
      name: album.name,
      label: album.name,
      count: visibleVideos.filter((v) => v.album === album.name).length,
      poster: album.poster,
    })),
  ];

  return (
    <div className="gm-page gm-videos-page">
      <div className="section-head">
        <div>
          <h2 className="gm-page-title">MV</h2>
          <p className="gm-page-subtitle">
            周杰伦本地 MV · {embeddedVideos.length} 首可内嵌播放
            {albumFilter !== 'all' ? ` · ${albumFilter}` : ''}
            {pendingConvert > 0 ? ` · ${pendingConvert} 首待转换` : ''}
          </p>
        </div>
        <div className="mv-toolbar">
          <input
            className="gm-input mv-search"
            value={query}
            placeholder="搜索歌名 / 专辑"
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="button" className={`gm-pill ${autoplayNext ? 'primary' : ''}`} onClick={toggleAutoplay}>
            {autoplayNext ? '连播开' : '连播关'}
          </button>
          {hiddenVideos.length > 0 && (
            <button type="button" className="gm-link" onClick={restoreVideos}>恢复已隐藏</button>
          )}
        </div>
      </div>

      {pendingConvert > 0 && (
        <p className="gm-hint mv-convert-hint">
          还有 {pendingConvert} 首 MKV 未转换。想在应用内嵌播放，请先终端执行：
          <code>brew install ffmpeg && npm run videos:convert</code>
          转换完成后刷新页面即可内嵌播放。
        </p>
      )}

      <div className="mv-layout">
        <aside className="mv-albums">
          {albumOptions.map((album) => (
            <button
              key={album.name}
              type="button"
              className={`mv-album-item ${albumFilter === album.name ? 'active' : ''}`}
              onClick={() => changeAlbum(album.name)}
            >
              <img src={mediaUrl(album.poster || '/media/posters/music-master.svg')} alt="" draggable={false} />
              <span>
                <strong>{album.label}</strong>
                <small>{album.count} 首</small>
              </span>
            </button>
          ))}
        </aside>

        <div className="mv-main">
          {current && inApp ? (
            <section className="gm-video-player">
              <video
                ref={videoRef}
                key={current.id}
                src={mediaUrl(current.url)}
                poster={mediaUrl(current.poster)}
                controls
                autoPlay
                preload="metadata"
                onPlay={pauseMusic}
                onEnded={onVideoEnded}
                onError={onVideoError}
              />

              <div className="video-meta">
                <small>{current.album || '本地 MV'} · {(current.format || 'MP4').toUpperCase()} · {formatSize(current.size)}</small>
                <h3>{current.title}</h3>
                <p>{current.artist}{current.trackNo ? ` · 曲目 ${current.trackNo}` : ''}</p>
                {playError && <p className="video-error">{playError}</p>}
                <div className="video-actions">
                  <button type="button" className="gm-pill" onClick={() => playRelative(-1)} disabled={playableVideos.length < 2}>上一首</button>
                  <button type="button" className="gm-pill primary" onClick={() => playCurrent(current)}>播放</button>
                  <button type="button" className="gm-pill" onClick={() => playRelative(1)} disabled={playableVideos.length < 2}>下一首</button>
                  <button type="button" className="gm-pill danger" onClick={() => deleteVideo(current)}>隐藏</button>
                </div>
              </div>
            </section>
          ) : (
            <p className="gm-hint">
              {configured && !inApp
                ? '当前曲目仍是 MKV，请先运行 npm run videos:convert 转换后再播放。'
                : '还没有可内嵌播放的 MV。'}
            </p>
          )}

          <section className="gm-section">
            <div className="section-head">
              <h3>{albumFilter === 'all' ? '全部 MV' : albumFilter}</h3>
              <span className="gm-muted">{filteredVideos.length} 首</span>
            </div>
            {filteredVideos.length ? (
              <div className="gm-video-grid compact">
                {filteredVideos.map((video) => (
                  <VideoCard
                    key={video.id}
                    video={video}
                    active={video.id === current?.id}
                    onSelect={selectVideo}
                    onDelete={deleteVideo}
                  />
                ))}
              </div>
            ) : (
              <p className="gm-hint">没有匹配的 MV。</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
