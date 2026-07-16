/* Cookie Music — 全局播放器状态：队列、播放模式、本地曲库、音频引擎 */
import React from 'react';
import { useAudioEngine, fileToQueueItem, isAudioFile } from '../core/audioEngine.js';
import { durToSec } from '../core/catalog.js';
import * as apiProvider from '../core/apiProvider.js';
import * as localLibrary from '../core/localLibrary.js';
import * as theme from '../core/theme.js';

const PlayerContext = React.createContext(null);

const RECENTS_KEY = 'gm-recent-plays-v1';
const RECENTS_MAX = 50;

function recentKey(item) {
  return item.track.id || `${item.track.title}::${item.track.artist || item.album.artist}`;
}

function loadRecents() {
  try {
    return JSON.parse(localStorage.getItem(RECENTS_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function localTrackKey(item) {
  return item?.track?.localId || item?.track?.id || '';
}

export const PLAY_MODES = [
  { id: 'order', label: '循环播放', icon: '⇆' },
  { id: 'shuffle', label: '随机播放', icon: '⤨' },
  { id: 'repeat-one', label: '单曲循环', icon: '↺' },
];

export function PlayerProvider({ children }) {
  const [queue, setQueue] = React.useState([]);
  const [currentIndex, setCurrentIndex] = React.useState(-1);
  const [playing, setPlaying] = React.useState(false);
  const [pos, setPos] = React.useState(0);
  const [volume, setVolume] = React.useState(0.72);
  const [playMode, setPlayMode] = React.useState('order');
  const [localTracks, setLocalTracks] = React.useState([]);
  const [queueOpen, setQueueOpen] = React.useState(false);
  const [nowPlayingOpen, setNowPlayingOpen] = React.useState(false);

  const current = currentIndex >= 0 ? queue[currentIndex] : null;
  const fallbackDur = current ? Math.max(1, durToSec(current.track.dur)) : 1;

  const queueRef = React.useRef(queue);
  const indexRef = React.useRef(currentIndex);
  const modeRef = React.useRef(playMode);
  const artworkPreloadAttemptedRef = React.useRef(new Set());
  queueRef.current = queue;
  indexRef.current = currentIndex;
  modeRef.current = playMode;

  const replayRef = React.useRef(() => {});

  const preloadLocalArtwork = React.useCallback(async (items) => {
    await Promise.allSettled(items.map(async (item) => {
      const key = localTrackKey(item);
      if (!item.track.local || !key || item.track.artwork || item.album.artwork
        || artworkPreloadAttemptedRef.current.has(key)) {
        return;
      }
      artworkPreloadAttemptedRef.current.add(key);
      await apiProvider.matchTrackMetadata(item);
      await localLibrary.updateLocalTrackMetadata(item);
    }));
    return items;
  }, []);

  React.useEffect(() => {
    let cancelled = false;
    localLibrary.loadLocalTracks()
      .then(preloadLocalArtwork)
      .then((items) => {
        if (!cancelled && items.length) setLocalTracks(items);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [preloadLocalArtwork]);

  const advance = React.useCallback((step, { fromEnded = false } = {}) => {
    const list = queueRef.current;
    if (!list.length) return;
    const mode = modeRef.current;

    if (fromEnded && mode === 'repeat-one') {
      setPlaying(true);
      replayRef.current();
      return;
    }

    if (mode === 'shuffle' && list.length > 1) {
      let next = indexRef.current;
      while (next === indexRef.current) next = Math.floor(Math.random() * list.length);
      setCurrentIndex(next);
    } else {
      setCurrentIndex((i) => (i + step + list.length) % list.length);
    }
    setPos(0);
    setPlaying(true);
  }, []);

  const audio = useAudioEngine({
    current,
    playing,
    volume,
    setPos,
    setPlaying,
    onEnded: () => advance(1, { fromEnded: true }),
  });
  replayRef.current = audio.replay;
  const dur = audio.duration || fallbackDur;

  // 当前歌曲或主题变化时刷新动态配色
  React.useEffect(() => {
    if (current) theme.applyForTrack(current);
    function onThemeChanged() {
      if (current) theme.applyForTrack(current);
    }
    window.addEventListener('gm-theme-changed', onThemeChanged);
    return () => window.removeEventListener('gm-theme-changed', onThemeChanged);
  }, [current]);

  // 记录最近播放（去重置顶，最多 50 条）
  const [recents, setRecents] = React.useState(loadRecents);
  React.useEffect(() => {
    if (!current) return;
    setRecents((old) => {
      const key = recentKey(current);
      const next = [current, ...old.filter((x) => recentKey(x) !== key)].slice(0, RECENTS_MAX);
      // 本地文件的 objectUrl 重启后失效，不持久化；其余去掉临时字段后存盘
      const serializable = next
        .filter((x) => !x.track.local)
        .map((x) => ({ album: { ...x.album }, track: { ...x.track, objectUrl: undefined } }));
      try {
        localStorage.setItem(RECENTS_KEY, JSON.stringify(serializable));
      } catch (e) { /* 存储满时忽略 */ }
      return next;
    });
  }, [current]);

  const clearRecents = React.useCallback(() => {
    setRecents([]);
    localStorage.removeItem(RECENTS_KEY);
  }, []);

  const playQueue = React.useCallback((list, index = 0) => {
    if (!list || !list.length) return;
    setQueue(list);
    setCurrentIndex(Math.max(0, Math.min(index, list.length - 1)));
    setPos(0);
    setPlaying(true);
  }, []);

  const playItem = React.useCallback((item, list) => {
    const nextQueue = list && list.length ? list : queueRef.current;
    const index = Math.max(0, nextQueue.indexOf(item));
    playQueue(nextQueue, index);
  }, [playQueue]);

  const togglePlay = React.useCallback(() => {
    if (!queueRef.current.length) return;
    setPlaying((value) => !value);
  }, []);

  const next = React.useCallback(() => advance(1), [advance]);
  const prev = React.useCallback(() => advance(-1), [advance]);

  const cyclePlayMode = React.useCallback(() => {
    setPlayMode((mode) => {
      const idx = PLAY_MODES.findIndex((m) => m.id === mode);
      return PLAY_MODES[(idx + 1) % PLAY_MODES.length].id;
    });
  }, []);

  const importFiles = React.useCallback(async (files) => {
    const picked = Array.from(files || []).filter(isAudioFile);
    if (!picked.length) return [];
    const items = picked.map(fileToQueueItem);
    await Promise.allSettled(items.map((item, index) => localLibrary.saveLocalTrack(item, picked[index])));
    await preloadLocalArtwork(items);
    setLocalTracks((old) => {
      const known = new Set(old.map(localTrackKey));
      return [...old, ...items.filter((x) => !known.has(localTrackKey(x)))];
    });
    return items;
  }, [preloadLocalArtwork]);

  const removeLocalTrack = React.useCallback((item) => {
    const id = localTrackKey(item);
    if (item?.track?.objectUrl) URL.revokeObjectURL(item.track.objectUrl);
    setLocalTracks((old) => old.filter((x) => localTrackKey(x) !== id));
    localLibrary.deleteLocalTrack(item).catch(() => {});
  }, []);

  React.useEffect(() => {
    function isEditableTarget(target) {
      const tag = target?.tagName?.toLowerCase();
      return target?.isContentEditable || tag === 'input' || tag === 'textarea' || tag === 'select';
    }

    function handleKeyDown(event) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || isEditableTarget(event.target)) return;

      if (event.code === 'Space') {
        event.preventDefault();
        togglePlay();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        next();
      } else if (event.key === '/') {
        event.preventDefault();
        document.querySelector('[data-global-search]')?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [next, prev, togglePlay]);

  const value = {
    queue, currentIndex, current, playing, pos, volume, playMode, dur,
    localTracks, queueOpen, nowPlayingOpen, recents,
    resolving: audio.resolving,
    audioDuration: audio.duration,
    seek: audio.seek,
    playQueue, playItem, togglePlay, next, prev, cyclePlayMode, setPlayMode,
    setPlaying, setVolume, importFiles, removeLocalTrack, clearRecents,
    setQueueOpen, setNowPlayingOpen,
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const context = React.useContext(PlayerContext);
  if (!context) throw new Error('usePlayer must be used inside <PlayerProvider>');
  return context;
}
