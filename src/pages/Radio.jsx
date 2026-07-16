import React from 'react';
import { stations } from '../core/catalog.js';
import { usePlayer } from '../store/PlayerContext.jsx';

const STATION_TAGS = {
  pulse: ['热歌', '高能', '通勤'],
  discovery: ['发现', '新鲜', '随机漫游'],
  classics: ['经典', '专辑感', '回放'],
  'night-radio': ['深夜', '安静', '城市'],
};

/** 电台：点一下开播，整条队列循环放 */
export default function Radio() {
  const { playQueue, queue, playing } = usePlayer();
  const featured = stations[0];

  return (
    <div className="gm-page gm-radio-page">
      <section
        className="radio-hero"
        style={{ background: `linear-gradient(135deg, ${featured.colors[0]}, ${featured.colors[1]})` }}
      >
        <div>
          <span className="radio-eyebrow">COOKIE RADIO</span>
          <h2>一键进入连续播放的音乐频道</h2>
          <p>每个电台都是一条已调好顺序的无尽队列：热歌、发现、经典和深夜氛围，随手点开就能放。</p>
          <div className="radio-hero-actions">
            <button type="button" className="radio-hero-play" onClick={() => playQueue(featured.songs, 0)}>播放推荐电台 ▶</button>
            <span>{stations.length} 个频道 · 每台 {featured.songs.length} 首</span>
          </div>
        </div>
        <div className="radio-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <div className="section-head radio-section-head">
        <div>
          <h2 className="gm-page-title">电台</h2>
          <p className="gm-page-subtitle">选择一个氛围，Cookie Music 会按频道曲目持续播放。</p>
        </div>
      </div>

      <div className="gm-station-grid full">
        {stations.map((station) => {
          const live = playing && queue === station.songs;
          const preview = station.songs.slice(0, 3);
          const tags = STATION_TAGS[station.id] || ['RADIO'];
          return (
            <button key={station.id} className="gm-station-card tall"
              style={{ background: `linear-gradient(130deg, ${station.colors[0]}, ${station.colors[1]})` }}
              onClick={() => playQueue(station.songs, 0)}>
              <div className="station-content">
                <span className={`station-live ${live ? 'on' : ''}`}>{live ? '● 正在收听' : 'RADIO'}</span>
                <strong>{station.title}</strong>
                <p>{station.subtitle}</p>
                <div className="station-tags">
                  {tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="station-preview">
                  {preview.map((item, index) => (
                    <span key={`${item.track.id}-${index}`}>
                      {String(index + 1).padStart(2, '0')} · {item.track.title}
                    </span>
                  ))}
                </div>
              </div>
              <span className="station-play">{live ? 'Ⅱ' : '▶'}</span>
            </button>
          );
        })}
      </div>
      <p className="gm-hint radio-footnote">电台会按台里的曲目顺序连续播放，可随时切换播放模式。</p>
    </div>
  );
}
