import React from 'react';
import { Link } from 'react-router-dom';
import Cover from '../components/Cover.jsx';
import TrackList from '../components/TrackList.jsx';
import { useUser } from '../store/UserContext.jsx';
import { usePlayer } from '../store/PlayerContext.jsx';

/** 我喜欢的音乐：由 ♥ 收藏自动形成的歌单 */
export default function Favorites() {
  const { user, favorites } = useUser();
  const { playQueue } = usePlayer();

  if (!user) {
    return (
      <div className="gm-page">
        <h2 className="gm-page-title">我喜欢的音乐</h2>
        <div className="gm-empty">
          登录后就能收藏歌曲、生成你的专属歌单。
          <div style={{ marginTop: 12 }}>
            <Link className="gm-pill primary" to="/profile">去登录</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="gm-page">
      <header className="gm-detail-head">
        <Cover colors={['#FA2D48', '#F107A3']} seed="♥" size={180} rounded={18} />
        <div className="detail-meta">
          <span className="eyebrow">歌单</span>
          <h1>我喜欢的音乐</h1>
          <p>{user.nickname} · {favorites.length} 首</p>
          {favorites.length > 0 && (
            <div className="detail-actions">
              <button className="gm-pill primary" onClick={() => playQueue(favorites, 0)}>▶ 播放全部</button>
              <button className="gm-pill" onClick={() => {
                const shuffled = [...favorites].sort(() => Math.random() - 0.5);
                playQueue(shuffled, 0);
              }}>⤨ 随机播放</button>
            </div>
          )}
        </div>
      </header>

      {favorites.length
        ? <TrackList items={favorites} />
        : <div className="gm-empty">还没有喜欢的歌。在任意列表里点 ♡，就会出现在这里。</div>}
    </div>
  );
}
