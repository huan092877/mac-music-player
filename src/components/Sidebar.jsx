import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import appIconUrl from '../../assets/app-icon.png';
import { playlists } from '../core/catalog.js';
import { useUser } from '../store/UserContext.jsx';

const ONLINE_NAV = [
  { to: '/', label: '推荐', icon: '♪', end: true },
  { to: '/browse', label: '浏览', icon: '▦' },
  { to: '/radio', label: '电台', icon: '◉' },
  { to: '/rank', label: '排行榜', icon: '△' },
  { to: '/search', label: '搜索', icon: '⌕' },
];

const LIBRARY_NAV = [
  { to: '/favorites', label: '我喜欢', icon: '♥' },
  { to: '/recent', label: '最近播放', icon: '◷' },
  { to: '/artists', label: '歌手', icon: '✻' },
  { to: '/albums', label: '专辑', icon: '◎' },
  { to: '/songs', label: '歌曲', icon: '♫' },
  { to: '/videos', label: 'MV', icon: '▶' },
  { to: '/local', label: '本地音乐', icon: '⬇' },
];

function NavItem({ to, label, icon, end }) {
  return (
    <NavLink to={to} end={end}
      className={({ isActive }) => `gm-nav-item ${isActive ? 'active' : ''}`}>
      <span className="nav-icon">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}

export default function Sidebar() {
  const navigate = useNavigate();
  const { user, userPlaylists, createPlaylist } = useUser();

  function handleCreatePlaylist() {
    if (!user) {
      navigate('/profile');
      return;
    }
    const playlist = createPlaylist('新建歌单');
    if (playlist) navigate(`/my-playlist/${playlist.id}`);
  }

  return (
    <aside className="gm-sidebar">
      {/* 给 macOS 原生红绿灯按钮留出空间 */}
      <div className="gm-traffic-space" />

      <div className="gm-logo">
        <img className="logo-icon" src={appIconUrl} alt="" aria-hidden="true" />
        <strong>Cookie 音乐</strong>
      </div>

      <nav className="gm-nav">
        <div className="gm-nav-group">
          <div className="gm-nav-title">在线音乐</div>
          {ONLINE_NAV.map((item) => <NavItem key={item.to} {...item} />)}
        </div>

        <div className="gm-nav-group">
          <div className="gm-nav-title">资料库</div>
          {LIBRARY_NAV.map((item) => <NavItem key={item.to} {...item} />)}
        </div>

        <div className="gm-nav-group">
          <div className="gm-nav-title with-action">
            <span>我的歌单</span>
            <button type="button" title={user ? '新建歌单' : '登录后新建歌单'}
              onClick={handleCreatePlaylist}>＋</button>
          </div>
          {userPlaylists.length ? userPlaylists.map((p) => (
            <NavLink key={p.id} to={`/my-playlist/${p.id}`}
              className={({ isActive }) => `gm-nav-item playlist ${isActive ? 'active' : ''}`}>
              <span className="nav-swatch"
                style={{ background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})` }} />
              <span className="nav-ellipsis">{p.title}</span>
            </NavLink>
          )) : (
            <button type="button" className="gm-nav-item playlist empty" onClick={handleCreatePlaylist}>
              <span className="nav-icon">＋</span>
              <span>{user ? '创建第一个歌单' : '登录后创建歌单'}</span>
            </button>
          )}
        </div>

        <div className="gm-nav-group">
          <div className="gm-nav-title">精选歌单</div>
          {playlists.map((p) => (
            <NavLink key={p.id} to={`/playlist/${p.id}`}
              className={({ isActive }) => `gm-nav-item playlist ${isActive ? 'active' : ''}`}>
              <span className="nav-swatch"
                style={{ background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})` }} />
              <span className="nav-ellipsis">{p.title}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </aside>
  );
}
