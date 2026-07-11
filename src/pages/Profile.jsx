import React from 'react';
import { Link } from 'react-router-dom';
import TrackList from '../components/TrackList.jsx';
import { useUser } from '../store/UserContext.jsx';
import { usePlayer } from '../store/PlayerContext.jsx';

function AuthCard() {
  const { login, register } = useUser();
  const [mode, setMode] = React.useState('login');
  const [name, setName] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [nickname, setNickname] = React.useState('');
  const [error, setError] = React.useState('');

  function submit(event) {
    event.preventDefault();
    const result = mode === 'login'
      ? login(name, password)
      : register(name, password, nickname);
    if (!result.ok) setError(result.error);
  }

  return (
    <div className="gm-auth-card">
      <h2>{mode === 'login' ? '登录 Cookie 音乐' : '注册新账号'}</h2>
      <p className="auth-hint">账号数据保存在本机，用于「我喜欢」歌单与个性化推荐。</p>

      <form onSubmit={submit}>
        <div className="modal-field">
          <label>用户名</label>
          <input value={name} autoFocus placeholder="2-20 位字母/数字/中文"
            onChange={(event) => { setName(event.target.value); setError(''); }} />
        </div>
        {mode === 'register' && (
          <div className="modal-field">
            <label>昵称（可选）</label>
            <input value={nickname} placeholder="显示用昵称"
              onChange={(event) => setNickname(event.target.value)} />
          </div>
        )}
        <div className="modal-field">
          <label>密码</label>
          <input type="password" value={password} placeholder="至少 4 位"
            onChange={(event) => { setPassword(event.target.value); setError(''); }} />
        </div>

        {error && <div className="auth-error">{error}</div>}

        <div className="auth-actions">
          <button type="submit" className="gm-pill primary">
            {mode === 'login' ? '登录' : '注册并登录'}
          </button>
          <button type="button" className="gm-pill"
            onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}>
            {mode === 'login' ? '没有账号？去注册' : '已有账号？去登录'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function Profile() {
  const { user, favorites, searches, logout } = useUser();
  const { recents, playQueue } = usePlayer();

  if (!user) {
    return (
      <div className="gm-page">
        <h2 className="gm-page-title">个人中心</h2>
        <AuthCard />
      </div>
    );
  }

  const joined = new Date(user.createdAt).toLocaleDateString('zh-CN');

  return (
    <div className="gm-page">
      <header className="gm-profile-head">
        <div className="profile-avatar">{(user.nickname || user.username).slice(0, 1).toUpperCase()}</div>
        <div className="detail-meta">
          <span className="eyebrow">个人中心</span>
          <h1>{user.nickname}</h1>
          <p>@{user.username} · {joined} 加入</p>
          <div className="detail-actions">
            <button className="gm-pill" onClick={logout}>退出登录</button>
          </div>
        </div>
        <div className="profile-stats">
          <div className="stat"><strong>{favorites.length}</strong><small>我喜欢</small></div>
          <div className="stat"><strong>{recents.length}</strong><small>最近播放</small></div>
          <div className="stat"><strong>{searches.length}</strong><small>搜索记录</small></div>
        </div>
      </header>

      <section className="gm-section">
        <div className="section-head">
          <h3>我喜欢的音乐</h3>
          <Link className="gm-link" to="/favorites">查看全部 ›</Link>
        </div>
        {favorites.length
          ? (
            <>
              <div className="detail-actions" style={{ marginBottom: 10 }}>
                <button className="gm-pill primary" onClick={() => playQueue(favorites, 0)}>▶ 播放全部</button>
              </div>
              <TrackList items={favorites.slice(0, 10)} />
            </>
          )
          : <div className="gm-empty">还没有喜欢的歌，点歌曲行里的 ♡ 收藏。</div>}
      </section>

      {searches.length > 0 && (
        <section className="gm-section">
          <div className="section-head"><h3>最近搜索</h3></div>
          <div className="profile-tags">
            {searches.map((keyword) => (
              <Link key={keyword} className="gm-pill" to={`/search?q=${encodeURIComponent(keyword)}`}>
                {keyword}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
