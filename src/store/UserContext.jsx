/* Cookie Music — 本地用户体系：注册/登录、我喜欢、搜索历史（localStorage 持久化） */
import React from 'react';

const USERS_KEY = 'gm-users-v1';
const SESSION_KEY = 'gm-session-v1';
const SEARCH_KEY = 'gm-search-history-v1';
const SEARCH_MAX = 10;
const PLAYLIST_COLORS = [
  ['#30D158', '#0A84FF'],
  ['#FA2D48', '#FF8A5B'],
  ['#7B2FF7', '#BF5AF2'],
  ['#34C7B5', '#0A84FF'],
  ['#FF2D55', '#F107A3'],
];

function loadJSON(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value == null ? fallback : value;
  } catch (e) {
    return fallback;
  }
}

/* 演示用的本地口令散列（非安全存储，正式产品应走后端认证） */
function hashPassword(password) {
  const s = `cookie::${password}`;
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) + s.charCodeAt(i)) >>> 0;
  return h.toString(16);
}

export function favKey(item) {
  return item.track.id || `${item.track.title}::${item.track.artist || item.album.artist}`;
}

function favsKeyFor(username) {
  return `gm-favs-${username}`;
}

function playlistsKeyFor(username) {
  return `gm-user-playlists-${username}`;
}

function serializeItems(items) {
  return items.map((x) => ({
    album: { ...x.album },
    track: { ...x.track, objectUrl: undefined },
  }));
}

function serializePlaylists(playlists) {
  return playlists.map((playlist) => ({
    ...playlist,
    songs: serializeItems(playlist.songs || []),
  }));
}

function persistPlaylists(username, playlists) {
  if (!username) return;
  localStorage.setItem(playlistsKeyFor(username), JSON.stringify(serializePlaylists(playlists)));
}

function makePlaylistId() {
  return `upl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

const UserContext = React.createContext(null);

export function UserProvider({ children }) {
  const [username, setUsername] = React.useState(() => loadJSON(SESSION_KEY, null));
  const [favorites, setFavorites] = React.useState(() =>
    username ? loadJSON(favsKeyFor(username), []) : []);
  const [userPlaylists, setUserPlaylists] = React.useState(() =>
    username ? loadJSON(playlistsKeyFor(username), []) : []);
  const [searches, setSearches] = React.useState(() => loadJSON(SEARCH_KEY, []));

  const users = () => loadJSON(USERS_KEY, {});

  const profile = React.useMemo(() => {
    if (!username) return null;
    const info = users()[username];
    return info ? { username, nickname: info.nickname || username, createdAt: info.createdAt } : null;
  }, [username]);

  function register(name, password, nickname) {
    const trimmed = String(name || '').trim();
    if (!/^[\w\u4e00-\u9fa5]{2,20}$/.test(trimmed)) return { ok: false, error: '用户名需为 2-20 位字母/数字/中文' };
    if (String(password || '').length < 4) return { ok: false, error: '密码至少 4 位' };
    const all = users();
    if (all[trimmed]) return { ok: false, error: '用户名已存在' };
    all[trimmed] = {
      hash: hashPassword(password),
      nickname: String(nickname || '').trim() || trimmed,
      createdAt: Date.now(),
    };
    localStorage.setItem(USERS_KEY, JSON.stringify(all));
    return login(trimmed, password);
  }

  function login(name, password) {
    const trimmed = String(name || '').trim();
    const info = users()[trimmed];
    if (!info || info.hash !== hashPassword(password)) return { ok: false, error: '用户名或密码不正确' };
    localStorage.setItem(SESSION_KEY, JSON.stringify(trimmed));
    setUsername(trimmed);
    setFavorites(loadJSON(favsKeyFor(trimmed), []));
    setUserPlaylists(loadJSON(playlistsKeyFor(trimmed), []));
    return { ok: true };
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setUsername(null);
    setFavorites([]);
    setUserPlaylists([]);
  }

  const favSet = React.useMemo(() => new Set(favorites.map(favKey)), [favorites]);
  const isFavorite = React.useCallback((item) => !!item && favSet.has(favKey(item)), [favSet]);

  /** 收藏/取消收藏；未登录返回 false（由调用方引导去登录） */
  const toggleFavorite = React.useCallback((item) => {
    if (!username || !item) return false;
    setFavorites((old) => {
      const key = favKey(item);
      const exists = old.some((x) => favKey(x) === key);
      const next = exists
        ? old.filter((x) => favKey(x) !== key)
        : [{ album: { ...item.album }, track: { ...item.track } }, ...old];
      try {
        localStorage.setItem(favsKeyFor(username), JSON.stringify(serializeItems(next)));
      } catch (e) { /* 存储满时忽略 */ }
      return next;
    });
    return true;
  }, [username]);

  const recordSearch = React.useCallback((keyword) => {
    const trimmed = String(keyword || '').trim();
    if (!trimmed) return;
    setSearches((old) => {
      const next = [trimmed, ...old.filter((x) => x !== trimmed)].slice(0, SEARCH_MAX);
      localStorage.setItem(SEARCH_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const createPlaylist = React.useCallback((title = '新建歌单', initialSongs = []) => {
    if (!username) return null;
    const trimmed = String(title || '').trim() || '新建歌单';
    const playlist = {
      id: makePlaylistId(),
      title: trimmed,
      subtitle: '我的自建歌单',
      seed: trimmed,
      colors: PLAYLIST_COLORS[Math.floor(Math.random() * PLAYLIST_COLORS.length)],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      songs: serializeItems(initialSongs),
    };
    setUserPlaylists((old) => {
      const next = [playlist, ...old];
      persistPlaylists(username, next);
      return next;
    });
    return playlist;
  }, [username]);

  const updatePlaylist = React.useCallback((id, patch) => {
    if (!username) return false;
    setUserPlaylists((old) => {
      const next = old.map((playlist) => playlist.id === id
        ? {
          ...playlist,
          ...patch,
          title: String(patch.title ?? playlist.title).trim() || playlist.title,
          seed: String(patch.title ?? playlist.seed).trim() || playlist.seed,
          updatedAt: Date.now(),
        }
        : playlist);
      persistPlaylists(username, next);
      return next;
    });
    return true;
  }, [username]);

  const deletePlaylist = React.useCallback((id) => {
    if (!username) return false;
    setUserPlaylists((old) => {
      const next = old.filter((playlist) => playlist.id !== id);
      persistPlaylists(username, next);
      return next;
    });
    return true;
  }, [username]);

  const addToPlaylist = React.useCallback((playlistId, item) => {
    if (!username || !item) return false;
    setUserPlaylists((old) => {
      const next = old.map((playlist) => {
        if (playlist.id !== playlistId) return playlist;
        const key = favKey(item);
        if ((playlist.songs || []).some((song) => favKey(song) === key)) return playlist;
        return {
          ...playlist,
          songs: [{ album: { ...item.album }, track: { ...item.track } }, ...(playlist.songs || [])],
          updatedAt: Date.now(),
        };
      });
      persistPlaylists(username, next);
      return next;
    });
    return true;
  }, [username]);

  const removeFromPlaylist = React.useCallback((playlistId, item) => {
    if (!username || !item) return false;
    setUserPlaylists((old) => {
      const key = favKey(item);
      const next = old.map((playlist) => playlist.id === playlistId
        ? {
          ...playlist,
          songs: (playlist.songs || []).filter((song) => favKey(song) !== key),
          updatedAt: Date.now(),
        }
        : playlist);
      persistPlaylists(username, next);
      return next;
    });
    return true;
  }, [username]);

  const value = {
    user: profile,
    favorites, isFavorite, toggleFavorite,
    userPlaylists, createPlaylist, updatePlaylist, deletePlaylist,
    addToPlaylist, removeFromPlaylist,
    searches, recordSearch,
    register, login, logout,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = React.useContext(UserContext);
  if (!context) throw new Error('useUser must be used inside <UserProvider>');
  return context;
}
