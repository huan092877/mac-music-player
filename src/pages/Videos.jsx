import React from 'react';
import { videos } from '../core/catalog.js';

const HIDDEN_FIXED_VIDEOS_KEY = 'gm-hidden-fixed-videos';

function readHiddenFixedVideos() {
  try {
    return JSON.parse(localStorage.getItem(HIDDEN_FIXED_VIDEOS_KEY) || '[]');
  } catch {
    return [];
  }
}

function VideoCard({ video, active, onSelect, onDelete }) {
  const configured = video.configured !== false && !!video.url;

  return (
    <div className={`gm-video-card ${active ? 'active' : ''}`}>
      <button type="button" className="video-card-main"
        onClick={() => onSelect(video)} disabled={!configured}
        title={configured ? `播放 ${video.title}` : '资源未配置'}>
        <span className="video-thumb">
          <img src={video.poster || '/media/posters/music-master.svg'} alt="" loading="eager" draggable={false} />
          <span className="video-play">{configured ? '▶' : '!'}</span>
          {!configured && <span className="video-badge">资源未配置</span>}
        </span>
        <strong>{video.title}</strong>
        <small>{video.artist} · {configured ? '本地视频' : '资源未配置'}</small>
      </button>
      <button type="button" className="video-delete" onClick={() => onDelete(video)}>删除</button>
    </div>
  );
}

export default function Videos() {
  const [hiddenVideos, setHiddenVideos] = React.useState(() => readHiddenFixedVideos());
  const hiddenSet = React.useMemo(() => new Set(hiddenVideos), [hiddenVideos]);
  const visibleVideos = videos.filter((video) => !hiddenSet.has(video.id));
  const playableVideos = visibleVideos.filter((video) => video.configured !== false && video.url);
  const [currentId, setCurrentId] = React.useState(playableVideos[0]?.id || visibleVideos[0]?.id);
  const current = visibleVideos.find((video) => video.id === currentId) || playableVideos[0] || visibleVideos[0];
  const configured = current?.configured !== false && !!current?.url;

  React.useEffect(() => {
    if (!current && visibleVideos[0]) setCurrentId(visibleVideos[0].id);
  }, [current, visibleVideos]);

  function deleteVideo(video) {
    if (!window.confirm(`删除「${video.title}」？这会从 MV 列表隐藏，不会删除磁盘文件。`)) return;
    const next = [...new Set([...hiddenVideos, video.id])];
    setHiddenVideos(next);
    localStorage.setItem(HIDDEN_FIXED_VIDEOS_KEY, JSON.stringify(next));
    if (currentId === video.id) {
      const nextVideo = visibleVideos.find((item) => item.id !== video.id);
      setCurrentId(nextVideo?.id);
    }
  }

  function restoreVideos() {
    setHiddenVideos([]);
    localStorage.removeItem(HIDDEN_FIXED_VIDEOS_KEY);
    setCurrentId(videos[0]?.id);
  }

  return (
    <div className="gm-page">
      <div className="section-head">
        <div>
          <h2 className="gm-page-title">MV</h2>
          <p className="gm-page-subtitle">优先播放固定本地视频；缺少文件的条目会标记为资源未配置。</p>
        </div>
      </div>

      {current ? (
        <section className="gm-video-player">
          {configured ? (
            <video key={current.id} src={current.url} poster={current.poster} controls preload="metadata" />
          ) : (
            <div className="video-missing">
              <img src={current.poster || '/media/posters/music-master.svg'} alt="" draggable={false} />
              <span>资源未配置</span>
            </div>
          )}
          <div className="video-meta">
            <small>{configured ? '本地固定资源' : '等待配置视频文件'}</small>
            <h3>{current.title}</h3>
            <p>{current.artist}</p>
            {current.sourcePath && <small>来源：{current.sourcePath}</small>}
            <div className="video-actions">
              <button type="button" className="gm-pill danger" onClick={() => deleteVideo(current)}>删除</button>
            </div>
          </div>
        </section>
      ) : (
        <p className="gm-hint">还没有配置 MV 资源。</p>
      )}

      <section className="gm-section">
        <div className="section-head">
          <h3>固定 MV 资源</h3>
          <span className="gm-muted">{playableVideos.length} 个可播放 / {visibleVideos.length} 个显示</span>
          {hiddenVideos.length > 0 && <button type="button" className="gm-link" onClick={restoreVideos}>恢复已删 MV</button>}
        </div>
        <div className="gm-video-grid compact">
          {visibleVideos.map((video) => (
            <VideoCard key={video.id} video={video} active={video.id === current?.id}
              onSelect={(next) => setCurrentId(next.id)} onDelete={deleteVideo} />
          ))}
        </div>
      </section>
    </div>
  );
}
