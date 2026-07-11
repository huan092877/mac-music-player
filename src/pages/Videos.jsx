import React from 'react';
import { videos } from '../core/catalog.js';

export default function Videos() {
  const [current, setCurrent] = React.useState(videos[0] || null);

  return (
    <div className="gm-page">
      <div className="gm-page-title-row">
        <h2 className="gm-page-title">MV 视频</h2>
        <span className="gm-link">来自 vueMusicBox · {videos.length} 个视频条目</span>
      </div>

      {current && (
        <section className="gm-video-player">
          <video key={current.id} controls poster={current.poster} preload="metadata">
            <source src={current.url} type="video/mp4" />
            你的浏览器暂不支持视频播放。
          </video>
          <div className="video-meta">
            <span className="eyebrow">正在播放</span>
            <h3>{current.title}</h3>
            <p>{current.artist} · {current.likes.toLocaleString()} 次喜欢</p>
            <small>媒体地址：{current.legacyPath}</small>
          </div>
        </section>
      )}

      <section className="gm-section">
        <div className="section-head">
          <h3>全部 MV</h3>
          <span className="gm-link">如果视频无法播放，请确认旧项目媒体服务 `localhost:3001` 可访问</span>
        </div>
        <div className="gm-video-grid">
          {videos.map((item) => (
            <button key={item.id} className={`gm-video-card ${current?.id === item.id ? 'active' : ''}`}
              onClick={() => setCurrent(item)}>
              <span className="video-thumb">
                <img src={item.poster} alt="" draggable={false} />
                <span className="video-play">▶</span>
              </span>
              <strong>{item.title}</strong>
              <small>{item.artist} · {item.likes.toLocaleString()} 赞</small>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
