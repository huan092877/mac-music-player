/* Cookie Music — 真实音频播放引擎（HTMLAudioElement 桥接 React 状态） */
import React from 'react';
import * as apiProvider from './apiProvider.js';
import { clockFmt } from './catalog.js';
import { mediaUrl } from './media.js';

const AUDIO_EXT_RE = /\.(mp3|m4a|aac|wav|flac|ogg|opus)$/i;

export function hasPlayableSource(item) {
  return !!(item && item.track && (item.track.url || item.track.src || item.track.objectUrl));
}

function getTrackSource(item) {
  if (!item || !item.track) return '';
  // 本地文件优先走 blob，不被 API 解析结果覆盖
  return item.track.objectUrl || mediaUrl(item.track.url) || mediaUrl(item.track.src) || '';
}

function titleFromFile(file) {
  const base = file.name.replace(AUDIO_EXT_RE, '').replace(/[_-]+/g, ' ').trim() || file.name;
  for (const sep of [' - ', ' – ', ' — ', '－']) {
    const idx = base.indexOf(sep);
    if (idx > 0) {
      return {
        artist: base.slice(0, idx).trim(),
        title: base.slice(idx + sep.length).trim(),
      };
    }
  }
  return { artist: '', title: base };
}

export function isAudioFile(file) {
  return file.type.startsWith('audio/') || AUDIO_EXT_RE.test(file.name);
}

export function fileToQueueItem(file, index) {
  const meta = titleFromFile(file);
  const localId = `local-${file.name}-${file.size}`;
  return {
    album: {
      id: 'local-library',
      title: '本地音乐',
      artist: meta.artist || '本地音乐',
      year: new Date().getFullYear(),
      colors: ['#30D158', '#0A84FF'],
      seed: 'Local Music',
    },
    track: {
      n: index + 1,
      id: localId,
      localId,
      title: meta.title,
      artist: meta.artist || undefined,
      dur: '0:00',
      fileName: file.name,
      objectUrl: URL.createObjectURL(file),
      local: true,
    },
  };
}

export function useAudioEngine({ current, playing, volume, setPos, setPlaying, onEnded }) {
  const audioRef = React.useRef(null);
  const onEndedRef = React.useRef(onEnded);
  const setPosRef = React.useRef(setPos);
  const setPlayingRef = React.useRef(setPlaying);
  const playingRef = React.useRef(playing);
  const currentRef = React.useRef(current);
  const [duration, setDuration] = React.useState(null);
  const [sourceReady, setSourceReady] = React.useState(false);
  const [resolving, setResolving] = React.useState(false);

  onEndedRef.current = onEnded;
  setPosRef.current = setPos;
  setPlayingRef.current = setPlaying;
  playingRef.current = playing;
  currentRef.current = current;

  React.useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audioRef.current = audio;

    const handleTime = () => {
      if (!audio.duration || !isFinite(audio.duration)) return;
      setPosRef.current(audio.currentTime / audio.duration);
    };
    const handleMeta = () => {
      if (!audio.duration || !isFinite(audio.duration)) return;
      setDuration(audio.duration);
      const item = currentRef.current;
      if (item?.track && (item.track.local || !item.track.dur || item.track.dur === '0:00')) {
        item.track.dur = clockFmt(audio.duration);
      }
    };
    const handleEnded = () => onEndedRef.current && onEndedRef.current();
    const handleError = () => {
      setSourceReady(false);
      setPlayingRef.current(false);
    };

    audio.addEventListener('timeupdate', handleTime);
    audio.addEventListener('loadedmetadata', handleMeta);
    audio.addEventListener('durationchange', handleMeta);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audio.removeEventListener('timeupdate', handleTime);
      audio.removeEventListener('loadedmetadata', handleMeta);
      audio.removeEventListener('durationchange', handleMeta);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = Math.max(0, Math.min(1, volume == null ? 0.7 : volume));
  }, [volume]);

  // 切歌 / 解析音源：本地 blob 等 canplay 后再标记可播；内置曲库走 API 搜索解析
  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    let cancelled = false;

    async function attachSource() {
      setSourceReady(false);
      setDuration(null);

      if (!current) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
        setResolving(false);
        return;
      }

      let src = getTrackSource(current);

      // 本地文件 / 内置曲库：先统一搜索匹配元数据（歌词与播放共用同一条结果）
      if (current.track.local || !src) {
        setResolving(true);
        try {
          if (current.track.local) {
            await apiProvider.matchTrackMetadata(current);
          } else {
            await apiProvider.resolveTrackBySearch(current);
          }
          src = getTrackSource(current);
        } catch (e) { /* 解析失败 */ }
        if (!cancelled) setResolving(false);
      }

      if (cancelled) return;

      if (!src) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
        setSourceReady(false);
        setPlayingRef.current(false);
        return;
      }

      await new Promise((resolve) => {
        const onReady = () => {
          if (cancelled) return;
          cleanup();
          setSourceReady(true);
          if (playingRef.current) {
            audio.play().catch(() => setPlayingRef.current(false));
          }
          resolve();
        };
        const onError = () => {
          if (cancelled) return;
          cleanup();
          setSourceReady(false);
          setPlayingRef.current(false);
          resolve();
        };
        const cleanup = () => {
          audio.removeEventListener('canplay', onReady);
          audio.removeEventListener('error', onError);
        };

        audio.addEventListener('canplay', onReady);
        audio.addEventListener('error', onError);

        if (audio.src !== src) {
          audio.pause();
          audio.src = src;
          audio.currentTime = 0;
          audio.load();
        } else if (audio.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
          onReady();
        }
      });
    }

    attachSource();
    return () => { cancelled = true; };
  }, [current]);

  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !sourceReady) return;

    if (playing) {
      audio.play().catch(() => setPlayingRef.current(false));
    } else {
      audio.pause();
    }
  }, [playing, sourceReady]);

  const seek = React.useCallback((nextPos) => {
    const audio = audioRef.current;
    const clamped = Math.max(0, Math.min(1, nextPos || 0));
    if (audio && sourceReady && audio.duration && isFinite(audio.duration)) {
      audio.currentTime = clamped * audio.duration;
    }
    setPosRef.current(clamped);
  }, [sourceReady]);

  const replay = React.useCallback(() => {
    const audio = audioRef.current;
    setPosRef.current(0);
    if (audio && sourceReady) {
      audio.currentTime = 0;
      audio.play().catch(() => setPlayingRef.current(false));
    }
  }, [sourceReady]);

  return { duration, sourceReady, resolving, seek, replay, hasPlayableSource: hasPlayableSource(current) };
}
