import React from 'react';
import Cover from './Cover.jsx';
import { usePlayer } from '../store/PlayerContext.jsx';
import { displayDur } from '../core/catalog.js';

function Row({ item, active, playing, onPlay }) {
  return (
    <button className={`drawer-row ${active ? 'active' : ''}`} onClick={onPlay}>
      <Cover item={item} size={36} rounded={8} />
      <span className="title-text">
        <strong>{item.track.title}</strong>
        <small>{item.track.artist || item.album.artist}</small>
      </span>
      <span className="row-side">{active && playing ? '♫' : displayDur(item.track.dur)}</span>
    </button>
  );
}

/** 播放队列抽屉：正在播放 / 即将播放 两段（对齐 Apple Music 的 Queue 面板） */
export default function QueueDrawer() {
  const { queue, current, currentIndex, playing, playItem, queueOpen, setQueueOpen } = usePlayer();

  // 即将播放 = 当前之后的曲目，循环模式下回绕到队首
  const upNext = currentIndex >= 0
    ? [...queue.slice(currentIndex + 1), ...queue.slice(0, currentIndex)]
    : queue;

  return (
    <>
      {queueOpen && <div className="gm-drawer-mask" onClick={() => setQueueOpen(false)} />}
      <aside className={`gm-queue-drawer ${queueOpen ? 'open' : ''}`}>
        <div className="drawer-head">
          <strong>播放队列</strong>
          <span>{queue.length} 首</span>
          <button onClick={() => setQueueOpen(false)}>✕</button>
        </div>
        <div className="drawer-body">
          {!queue.length && <div className="gm-empty">队列为空，去推荐页挑几首歌吧</div>}

          {current && (
            <>
              <div className="drawer-group-title">正在播放</div>
              <Row item={current} active playing={playing}
                onPlay={() => playItem(current, queue)} />
            </>
          )}

          {upNext.length > 0 && (
            <>
              <div className="drawer-group-title">即将播放</div>
              {upNext.map((item, index) => (
                <Row key={`${item.track.id || item.track.title}-${index}`}
                  item={item} active={false} playing={false}
                  onPlay={() => playItem(item, queue)} />
              ))}
            </>
          )}
        </div>
      </aside>
    </>
  );
}
