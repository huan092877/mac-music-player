import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { HOT_SEARCHES } from '../core/catalog.js';
import { MicIcon } from './Icons.jsx';
import { usePlayer } from '../store/PlayerContext.jsx';
import { useUser } from '../store/UserContext.jsx';
import { useUI } from '../store/UIContext.jsx';

export default function TopBar({ onOpenSettings, onOpenRecognize }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  const { importFiles, playQueue } = usePlayer();
  const { user, searches } = useUser();
  const { theme, setThemePreference } = useUI();
  const fileInputRef = React.useRef(null);
  const searchRef = React.useRef(null);
  const [keyword, setKeyword] = React.useState(urlQuery);
  const [showSuggestions, setShowSuggestions] = React.useState(false);

  // 唯一搜索框：与地址栏 ?q= 保持同步（前进/后退/直达链接都能对上）
  React.useEffect(() => { setKeyword(urlQuery); }, [urlQuery]);

  React.useEffect(() => {
    function handlePointerDown(event) {
      if (!searchRef.current?.contains(event.target)) setShowSuggestions(false);
    }
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  function searchWith(nextKeyword) {
    const trimmed = String(nextKeyword || '').trim();
    if (!trimmed) return;
    setKeyword(trimmed);
    setShowSuggestions(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  function submitSearch(event) {
    event.preventDefault();
    searchWith(keyword);
  }

  async function handleImport(files) {
    const items = await importFiles(files);
    if (items.length) {
      playQueue(items, 0);
      navigate('/local');
    }
  }

  function toggleTheme() {
    setThemePreference(theme === 'light' ? 'dark' : 'light');
  }

  return (
    <header className="gm-topbar">
      <input ref={fileInputRef} type="file" hidden multiple
        accept="audio/*,.mp3,.m4a,.aac,.wav,.flac,.ogg,.opus"
        onChange={(event) => { handleImport(event.target.files); event.target.value = ''; }} />

      <div className="gm-topbar-left gm-no-drag">
        <button className="nav-arrow" title="后退" onClick={() => navigate(-1)}>‹</button>
        <button className="nav-arrow" title="前进" onClick={() => navigate(1)}>›</button>
        <div className="gm-search-wrap" ref={searchRef}>
          <form className="gm-search" onSubmit={submitSearch}>
            <span>⌕</span>
            <input value={keyword} placeholder="搜索音乐，回车确认" data-global-search
              onFocus={() => setShowSuggestions(true)}
              onClick={() => setShowSuggestions(true)}
              onChange={(event) => {
                setKeyword(event.target.value);
                setShowSuggestions(true);
              }} />
          </form>
          {showSuggestions && (
            <div className="gm-search-suggestions">
              {!!searches.length && (
                <section>
                  <div className="suggestion-title">最近搜索</div>
                  <div className="suggestion-chips">
                    {searches.slice(0, 4).map((item) => (
                      <button key={item} type="button" onClick={() => searchWith(item)}>{item}</button>
                    ))}
                  </div>
                </section>
              )}
              <section>
                <div className="suggestion-title">热门搜索</div>
                <div className="hot-search-list">
                  {HOT_SEARCHES.slice(0, 8).map((item, index) => (
                    <button key={item} type="button" onClick={() => searchWith(item)}>
                      <span className={`hot-index n${index + 1}`}>{index + 1}</span>
                      <span>{item}</span>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>

      <div className="gm-topbar-right gm-no-drag">
        <button className="gm-pill" onClick={() => fileInputRef.current?.click()}>＋ 导入本地音乐</button>
        <button className="gm-pill icon" title={theme === 'light' ? '切换深色' : '切换浅色'}
          onClick={toggleTheme}>{theme === 'light' ? '☾' : '☀'}</button>
        <button className="gm-pill icon smart-icon-btn" title="听歌识曲" onClick={onOpenRecognize}>
          <MicIcon />
        </button>
        <button className="gm-pill icon" title="设置" onClick={onOpenSettings}>⚙</button>
        <button className={`gm-avatar-btn ${user ? 'logged' : ''}`}
          title={user ? `${user.nickname} · 个人中心` : '登录 / 个人中心'}
          onClick={() => navigate('/profile')}>
          {user ? (user.nickname || user.username).slice(0, 1).toUpperCase() : '登录'}
        </button>
      </div>
    </header>
  );
}
