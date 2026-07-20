import React from 'react';
import { useNavigate } from 'react-router-dom';
import Cover from '../components/Cover.jsx';
import { VolumeIcon } from '../components/Icons.jsx';
import PlayModeButton from '../components/PlayModeButton.jsx';
import { usePlayer } from '../store/PlayerContext.jsx';
import { useUser } from '../store/UserContext.jsx';
import { clockFmt } from '../core/catalog.js';
import { getParsedLyricForItem, loadConfig } from '../core/apiProvider.js';
import * as theme from '../core/theme.js';

const TRANS_KEY = 'gm-show-lyric-translation-v1';

function loadShowTranslation() {
  try {
    const value = localStorage.getItem(TRANS_KEY);
    if (value === null) return true;
    return value === '1';
  } catch (e) {
    return true;
  }
}

function lyricIndexFor(pos, dur, lyrics) {
  const now = pos * dur;
  let index = 0;
  lyrics.forEach((line, lineIndex) => {
    if (now >= line.t) index = lineIndex;
  });
  return index;
}

/** 沉浸式播放页：大封面 + 滚动歌词 + 动态渐变背景 */
export default function NowPlaying() {
  const {
    current, playing, pos, dur, volume, resolving, audioDuration,
    togglePlay, next, prev, seek,
    setVolume,
    nowPlayingOpen, setNowPlayingOpen,
  } = usePlayer();
  const { isFavorite, toggleFavorite } = useUser();
  const navigate = useNavigate();
  const lastVolRef = React.useRef(volume || 0.7);
  const [showTranslation, setShowTranslation] = React.useState(loadShowTranslation);

  function handleLike() {
    if (!toggleFavorite(current)) {
      // 未登录：收起播放页并跳去个人中心登录
      setNowPlayingOpen(false);
      navigate('/profile');
    }
  }

  function toggleMute() {
    if (volume > 0) {
      lastVolRef.current = volume;
      setVolume(0);
    } else {
      setVolume(lastVolRef.current || 0.7);
    }
  }

  function toggleTranslation() {
    setShowTranslation((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(TRANS_KEY, next ? '1' : '0');
      } catch (e) { /* ignore */ }
      return next;
    });
  }

  const apiConfig = loadConfig();
  const apiReady = apiConfig.enabled && apiConfig.baseUrl;
  // 匹配完成后 track.id 会更新，用于触发歌词拉取
  const lyricKey = current
    ? `${current.track.title}::${current.track._matchedId || current.track.id || ''}::${resolving}`
    : '';
  const [apiLyrics, setApiLyrics] = React.useState(null);
  const [lyricLoading, setLyricLoading] = React.useState(false);
  React.useEffect(() => {
    setApiLyrics(null);
    if (!current?.track?.title || !apiReady || resolving) {
      setLyricLoading(!!(current?.track?.title && apiReady && resolving));
      return undefined;
    }
    let cancelled = false;
    setLyricLoading(true);
    getParsedLyricForItem(current)
      .then((lines) => { if (!cancelled) setApiLyrics(lines); })
      .catch(() => { if (!cancelled) setApiLyrics(null); })
      .finally(() => { if (!cancelled) setLyricLoading(false); });
    return () => { cancelled = true; };
  }, [lyricKey, apiReady]);

  const lyrics = apiLyrics && apiLyrics.length ? apiLyrics : [];
  const hasTranslation = lyrics.some((line) => line.translation);
  const activeLyric = lyricIndexFor(pos, dur, lyrics);
  const lyricsRef = React.useRef(null);

  // 真实歌词末行时间远超音频长度 => 音源是试听片段。
  // 用歌词推算整首时长回写到列表/最近播放，播放进度仍按实际可播放长度。
  const lastLyricTime = apiLyrics?.length ? apiLyrics[apiLyrics.length - 1].t : 0;
  const isPreviewClip = !!(audioDuration && lastLyricTime > audioDuration + 20);
  React.useEffect(() => {
    if (isPreviewClip && current?.track) {
      current.track.dur = clockFmt(lastLyricTime);
    }
  }, [isPreviewClip, lastLyricTime, current]);

  // 当前歌词行滚动到视口中间
  React.useEffect(() => {
    const container = lyricsRef.current;
    if (!container || !nowPlayingOpen) return;
    const activeEl = container.querySelector('.np-line.active') || container.children[activeLyric];
    if (activeEl) {
      container.scrollTo({
        top: activeEl.offsetTop - container.clientHeight / 2 + activeEl.clientHeight / 2,
        behavior: 'smooth',
      });
    }
  }, [activeLyric, nowPlayingOpen, lyrics, showTranslation]);

  React.useEffect(() => {
    if (!nowPlayingOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setNowPlayingOpen(false);
      if (event.key === ' ') { event.preventDefault(); togglePlay(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nowPlayingOpen, setNowPlayingOpen, togglePlay]);

  const fallbackColors = current?.album.colors || ['#5E5CE6', '#BF5AF2'];
  const [palette, setPalette] = React.useState(() => theme.fallbackPalette(fallbackColors));
  React.useEffect(() => {
    let cancelled = false;
    theme.paletteForTrack(current).then((nextPalette) => {
      if (!cancelled) setPalette(nextPalette);
    });
    return () => { cancelled = true; };
  }, [current, current?.track?.artwork, current?.album?.artwork]);

  const liked = isFavorite(current);

  return (
    <div className={`gm-nowplaying ${nowPlayingOpen ? 'open' : ''}`}
      style={{ '--np-c1': palette.primaryColor, '--np-c2': palette.primaryColorDark }}>
      <div className="np-backdrop" />

      <button className="np-close gm-no-drag" title="收起 (Esc)"
        onClick={() => setNowPlayingOpen(false)}>⌄</button>

      {current && (
        <div className="np-body gm-no-drag">
          <div className="np-left">
            <div className={`np-disc ${playing ? 'spinning' : ''}`}>
              <Cover item={current} size={300} rounded={999} className="np-cover" />
            </div>
            <h1>{current.track.title}</h1>
            <p>{resolving ? '正在解析音源…' : (current.track.artist || current.album.artist)}
              {' · '}{current.track.album || current.album.title}
              {isPreviewClip && <span className="np-preview-badge">试听片段 {clockFmt(audioDuration)}</span>}</p>
          </div>

          <div className="np-lyrics-panel">
            {lyrics.length > 0 && (
              <div className="np-lyrics-toolbar">
                <button
                  type="button"
                  className={`np-trans-toggle ${showTranslation && hasTranslation ? 'on' : ''}`}
                  disabled={!hasTranslation}
                  title={
                    hasTranslation
                      ? (showTranslation ? '隐藏翻译' : '显示翻译')
                      : '暂无翻译歌词'
                  }
                  onClick={toggleTranslation}
                >
                  译
                </button>
              </div>
            )}
            <div className={`np-lyrics ${showTranslation && hasTranslation ? 'with-trans' : ''}`} ref={lyricsRef}>
              {lyrics.length ? (
                lyrics.map((line, index) => (
                  <button
                    type="button"
                    key={`${line.t}-${index}`}
                    className={`np-line ${index === activeLyric ? 'active' : ''}`}
                    onClick={() => seek(line.t / dur)}
                  >
                    <span className="np-line-text">{line.text}</span>
                    {showTranslation && line.translation ? (
                      <span className="np-line-trans">{line.translation}</span>
                    ) : null}
                  </button>
                ))
              ) : (
                <div className="np-lyrics-empty">
                  {lyricLoading ? '正在加载歌词…'
                    : !apiReady ? 'API 未就绪，请检查 .env 并重启客户端'
                      : '暂无歌词'}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="np-controls gm-no-drag">
        <span className="np-time">{clockFmt(pos * dur)}</span>
        <input type="range" min="0" max="1" step="0.001" value={pos}
          style={{ '--fill': `${pos * 100}%` }}
          onChange={(event) => seek(Number(event.target.value))} />
        <span className="np-time">{clockFmt(dur)}</span>

        <div className="np-buttons">
          <button className={`pb-btn np-like ${liked ? 'liked' : ''}`}
            title={liked ? '取消喜欢' : '我喜欢'} onClick={handleLike}>
            {liked ? '♥' : '♡'}
          </button>
          <PlayModeButton />
          <button className="pb-btn" title="上一首" onClick={prev}>⏮</button>
          <button className="pb-btn play big" onClick={togglePlay}>{playing ? 'Ⅱ' : '▶'}</button>
          <button className="pb-btn" title="下一首" onClick={next}>⏭</button>
          <div className="np-volume">
            <button className="pb-btn" title={volume === 0 ? '取消静音' : '静音'} onClick={toggleMute}>
              <VolumeIcon muted={volume === 0} />
            </button>
            <input type="range" min="0" max="1" step="0.01" value={volume}
              aria-label="音量"
              style={{ '--fill': `${volume * 100}%` }}
              onChange={(event) => setVolume(Number(event.target.value))} />
          </div>
        </div>
      </div>
    </div>
  );
}
