import React from 'react';
import TrackList from '../components/TrackList.jsx';
import { usePlayer } from '../store/PlayerContext.jsx';

/** 最近播放：按时间倒序，去重，最多 50 条（本地文件仅本次会话内保留） */
export default function Recent() {
  const { recents, playQueue, clearRecents } = usePlayer();

  return (
    <div className="gm-page">
      <div className="gm-page-title-row">
        <h2 className="gm-page-title">最近播放</h2>
        {recents.length > 0 && (
          <div className="detail-actions">
            <button className="gm-pill primary" onClick={() => playQueue(recents, 0)}>▶ 播放全部</button>
            <button className="gm-pill" onClick={clearRecents}>清空记录</button>
          </div>
        )}
      </div>

      {recents.length
        ? <TrackList items={recents} />
        : <div className="gm-empty">还没有播放记录，去推荐页放一首吧。</div>}
    </div>
  );
}
