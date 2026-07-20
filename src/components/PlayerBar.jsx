import React from 'react';
import { useNavigate } from 'react-router-dom';
import Cover from './Cover.jsx';
import { VolumeIcon } from './Icons.jsx';
import PlayModeButton from './PlayModeButton.jsx';
import { usePlayer } from '../store/PlayerContext.jsx';
import { useUser } from '../store/UserContext.jsx';
import { clockFmt } from '../core/catalog.js';

export default function PlayerBar() {
  const {
    current, playing, pos, dur, volume, resolving,
    togglePlay, next, prev, seek, setVolume,
    queueOpen, setQueueOpen, setNowPlayingOpen, queue,
  } = usePlayer();

  const { isFavorite, toggleFavorite } = useUser();
  const navigate = useNavigate();
  const lastVolRef = React.useRef(volume || 0.7);

  function toggleMute() {
    if (volume > 0) {
      lastVolRef.current = volume;
      setVolume(0);
    } else {
      setVolume(lastVolRef.current || 0.7);
    }
  }

  const title = current?.track.title || '未在播放';
  const artist = current
    ? (resolving ? '正在解析音源…' : (current.track.artist || current.album.artist))
    : 'Cookie Music';

  return (
    <footer className="gm-playerbar gm-no-drag">
      <div className="pb-progress">
        <input type="range" min="0" max="1" step="0.001" value={pos}
          style={{ '--fill': `${pos * 100}%` }}
          onChange={(event) => seek(Number(event.target.value))} />
      </div>

      <div className="pb-inner">
        <div className="pb-now" onClick={() => current && setNowPlayingOpen(true)}
          role="button" title={current ? '打开播放页（歌曲图片 + 歌词）' : ''}>
          <div className="pb-cover-wrap">
            <Cover item={current} size={52} rounded={10} className={current ? 'clickable' : ''} />
            {current && <span className="pb-cover-expand">⌃</span>}
          </div>
          <div className="pb-meta">
            <strong>{title}</strong>
            <small>{artist}</small>
          </div>
          {current && (
            <button className={`row-like pb-like ${isFavorite(current) ? 'liked' : ''}`}
              title={isFavorite(current) ? '取消喜欢' : '我喜欢'}
              onClick={(event) => {
                event.stopPropagation();
                if (!toggleFavorite(current)) navigate('/profile');
              }}>
              {isFavorite(current) ? '♥' : '♡'}
            </button>
          )}
          <span className="pb-time">{clockFmt(pos * dur)} / {clockFmt(dur)}</span>
        </div>

        <div className="pb-transport">
          <PlayModeButton />
          <button className="pb-btn" title="上一首" onClick={prev}>⏮</button>
          <button className="pb-btn play" title={playing ? '暂停' : '播放'} onClick={togglePlay}>
            {playing ? 'Ⅱ' : '▶'}
          </button>
          <button className="pb-btn" title="下一首" onClick={next}>⏭</button>
        </div>

        <div className="pb-extra">
          <button className="pb-btn small" title="歌词"
            onClick={() => current && setNowPlayingOpen(true)}>词</button>
          <button className={`pb-btn small ${queueOpen ? 'toggled' : ''}`} title="播放队列"
            onClick={() => setQueueOpen(!queueOpen)}>
            ☰<em className="pb-count">{queue.length || ''}</em>
          </button>
          <button className="pb-btn small" title={volume === 0 ? '取消静音' : '静音'} onClick={toggleMute}>
            <VolumeIcon muted={volume === 0} />
          </button>
          <input type="range" min="0" max="1" step="0.01" value={volume}
            style={{ '--fill': `${volume * 100}%` }}
            onChange={(event) => setVolume(Number(event.target.value))} />
        </div>
      </div>
    </footer>
  );
}
