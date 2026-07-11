/* Solara-only player page: API playback, local import, movable window */
const { durToSec, clockFmt } = window.GM_EXTRA;

function useMovableWindow() {
  const nativeWindowDrag = !!window.GuoMusicClient;
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });
  const [dragging, setDragging] = React.useState(false);
  const dragRef = React.useRef(null);

  const onPointerDown = (event) => {
    if (nativeWindowDrag) return;
    if (event.button !== 0) return;
    if (event.target.closest('.solara-no-drag, button, input, a, textarea, select')) return;

    const start = {
      x: event.clientX,
      y: event.clientY,
      offsetX: offset.x,
      offsetY: offset.y,
    };
    dragRef.current = start;
    setDragging(true);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (nativeWindowDrag) return;
    const start = dragRef.current;
    if (!start) return;
    setOffset({
      x: start.offsetX + event.clientX - start.x,
      y: start.offsetY + event.clientY - start.y,
    });
  };

  const onPointerUp = () => {
    if (nativeWindowDrag) return;
    dragRef.current = null;
    setDragging(false);
  };

  return {
    dragging,
    style: { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` },
    bind: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp },
  };
}

function makeQueueFromData() {
  const playlist = window.GM_DATA.playlists.find((item) => item.id === 'late') || window.GM_DATA.playlists[0];
  return playlist.songs.map((song, index) => ({
    album: {
      ...song.album,
      title: playlist.title,
      colors: playlist.colors,
      seed: playlist.seed,
    },
    track: { ...song.track, n: index + 1 },
  }));
}

function lyricIndexFor(pos, dur, lyrics) {
  const now = pos * dur;
  let index = 0;
  lyrics.forEach((line, lineIndex) => {
    if (now >= line.t) index = lineIndex;
  });
  return index;
}

function SolaraPlayer() {
  const movable = useMovableWindow();
  const [queue, setQueue] = React.useState(makeQueueFromData);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [pos, setPos] = React.useState(0);
  const [volume, setVolume] = React.useState(0.72);
  const [query, setQuery] = React.useState('');
  const [apiHits, setApiHits] = React.useState([]);
  const [apiLoading, setApiLoading] = React.useState(false);
  const [apiError, setApiError] = React.useState('');
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const [apiConfig, setApiConfig] = React.useState(() => window.GM_API_PROVIDER.loadConfig());
  const fileInputRef = React.useRef(null);

  const current = queue[currentIndex] || queue[0];
  const fallbackDur = current ? Math.max(1, durToSec(current.track.dur)) : 1;
  const audio = window.GM_AUDIO.useAudioEngine({
    current,
    playing,
    volume,
    pos,
    setPos,
    setPlaying,
    onEnded: () => next(),
  });
  const dur = audio.duration || fallbackDur;
  const lyrics = React.useMemo(
    () => window.GM_EXTRA.lyricsFor(`${current?.album.id}:${current?.track.n}`, dur),
    [current, dur],
  );
  const activeLyric = lyricIndexFor(pos, dur, lyrics);
  const shownQueue = query.trim() ? apiHits : queue;

  React.useEffect(() => {
    window.GM_SOLARA_THEME.applyForTrack(current, 'dark');
  }, [current]);

  React.useEffect(() => {
    if (!playing || !current || audio.hasPlayableSource || audio.resolving) return undefined;
    const timer = setInterval(() => {
      setPos((oldPos) => {
        const nextPos = oldPos + 0.25 / dur;
        if (nextPos >= 1) {
          next();
          return 0;
        }
        return nextPos;
      });
    }, 250);
    return () => clearInterval(timer);
  }, [playing, currentIndex, dur, audio.hasPlayableSource, audio.resolving]);

  React.useEffect(() => {
    const keyword = query.trim();
    if (!keyword || !apiConfig.enabled || !apiConfig.baseUrl) {
      setApiHits([]);
      setApiLoading(false);
      setApiError('');
      return undefined;
    }

    let cancelled = false;
    setApiLoading(true);
    setApiError('');
    const timer = setTimeout(() => {
      window.GM_API_PROVIDER.search(keyword, { config: apiConfig })
        .then((items) => {
          if (!cancelled) setApiHits(items);
        })
        .catch((error) => {
          if (!cancelled) {
            setApiHits([]);
            setApiError(error?.message || 'API 搜索失败');
          }
        })
        .finally(() => {
          if (!cancelled) setApiLoading(false);
        });
    }, 320);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, apiConfig]);

  function persistApiConfig(nextConfig) {
    const saved = window.GM_API_PROVIDER.saveConfig(nextConfig);
    setApiConfig(saved);
  }

  function playQueue(nextQueue, index = 0) {
    setQueue(nextQueue);
    setCurrentIndex(index);
    setPos(0);
    setPlaying(true);
  }

  function playItem(item, list) {
    const nextQueue = list && list.length ? list : queue;
    const index = Math.max(0, nextQueue.indexOf(item));
    playQueue(nextQueue, index);
  }

  function next() {
    setCurrentIndex((index) => (index + 1) % Math.max(1, queue.length));
    setPos(0);
    setPlaying(true);
  }

  function prev() {
    setCurrentIndex((index) => (index - 1 + queue.length) % Math.max(1, queue.length));
    setPos(0);
    setPlaying(true);
  }

  function importLocalFiles(files) {
    const picked = Array.from(files || []).filter((file) =>
      file.type.startsWith('audio/') || /\.(mp3|m4a|aac|wav|flac|ogg|opus)$/i.test(file.name));
    if (!picked.length) return;
    playQueue(picked.map(window.GM_AUDIO.fileToQueueItem), 0);
  }

  const title = current?.track.title || 'Not Playing';
  const artist = current?.track.artist || current?.album.artist || 'GuoMusic';
  const subtitle = query.trim()
    ? apiConfig.enabled ? 'API Search Results' : 'API 未启用，显示当前队列'
    : `${queue.length} songs · Solara palette`;

  return (
    <div className={`solara-window solara-drag-region ${movable.dragging ? 'dragging' : ''}`}
      style={movable.style} {...movable.bind}>
      <input ref={fileInputRef} className="solara-no-drag" type="file"
        accept="audio/*,.mp3,.m4a,.aac,.wav,.flac,.ogg,.opus" multiple hidden
        onChange={(event) => { importLocalFiles(event.target.files); event.target.value = ''; }} />

      <div className="solara-titlebar">
        <div className="traffic-spacer" />
        <div className="title-actions solara-no-drag">
          <button className="pill-button" onClick={() => fileInputRef.current?.click()}>＋ 导入本地音乐</button>
          <button className="pill-button" onClick={() => setSettingsOpen(true)}>⚙ 页面配置</button>
        </div>
      </div>

      <header className="solara-header">
        <div className="brand">
          <div className="eyebrow">Solara Music Player</div>
          <h1>{title}</h1>
          <p>{artist} · {subtitle}</p>
        </div>
        <div className="search-box solara-no-drag">
          <span>⌕</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索 API 音乐 / 当前队列" />
        </div>
      </header>

      <section className="cover-panel">
        <div className="cover-art" style={{
          background: `linear-gradient(140deg, ${current?.album.colors?.[0] || 'var(--primary-color)'}, ${current?.album.colors?.[1] || '#ff2d75'})`,
        }} />
        <div className="meta-card">
          <div className="eyebrow">Now Playing</div>
          <h2>{title}</h2>
          <p>{artist}</p>
        </div>
      </section>

      <section className="playlist-panel solara-no-drag">
        <div className="list-head">
          <span>#</span><span>Title</span><span>Time</span>
        </div>
        <div className="track-list">
          {apiLoading && <div className="empty">正在通过 API 搜索…</div>}
          {apiError && <div className="empty">{apiError}</div>}
          {!apiLoading && !shownQueue.length && <div className="empty">没有结果，先在页面配置里填写 API Base URL。</div>}
          {shownQueue.map((item, index) => {
            const active = item === current || (item.track.id && item.track.id === current?.track.id);
            return (
              <button key={`${item.track.id || item.track.title}-${index}`}
                className={`track-row ${active ? 'active' : ''}`}
                onClick={() => playItem(item, shownQueue)}>
                <span className="track-index">{active && playing ? '▶' : index + 1}</span>
                <span className="track-title">
                  <strong>{item.track.title}</strong>
                  <span>{item.track.artist || item.album.artist}</span>
                </span>
                <span className="duration">{item.track.dur}</span>
              </button>
            );
          })}
        </div>
      </section>

      <aside className="lyrics-panel">
        <h3>Lyrics</h3>
        <div className="lyrics">
          {lyrics.map((line, index) => (
            <p key={`${line.t}-${index}`} className={index === activeLyric ? 'active' : ''}>{line.text}</p>
          ))}
        </div>
      </aside>

      <footer className="controls solara-no-drag">
        <div className="now-mini">
          <div className="mini-art" />
          <div className="track-title">
            <strong>{title}</strong>
            <span>{audio.resolving ? '正在解析音源…' : artist}</span>
          </div>
        </div>
        <div className="transport">
          <button className="round-button" onClick={prev}>⏮</button>
          <button className="round-button play" onClick={() => setPlaying((value) => !value)}>
            {playing ? 'Ⅱ' : '▶'}
          </button>
          <button className="round-button" onClick={next}>⏭</button>
        </div>
        <div className="progress-wrap">
          <span>{clockFmt(pos * dur)}</span>
          <input className="range" type="range" min="0" max="1" step="0.001"
            value={pos} onChange={(event) => audio.seek(Number(event.target.value))} />
          <span>-{clockFmt(Math.max(0, dur - pos * dur))}</span>
          <input className="range" type="range" min="0" max="1" step="0.01"
            value={volume} onChange={(event) => setVolume(Number(event.target.value))}
            style={{ width: 90 }} />
        </div>
      </footer>

      {settingsOpen && (
        <div className="settings-overlay solara-no-drag">
          <div className="settings-card">
            <h2>页面配置</h2>
            <div className="switch-row">
              <span>启用 API 获取音乐</span>
              <input type="checkbox" checked={apiConfig.enabled}
                onChange={(event) => persistApiConfig({ ...apiConfig, enabled: event.target.checked })} />
            </div>
            <div className="field">
              <label>API Base URL</label>
              <input value={apiConfig.baseUrl || ''} placeholder="http://localhost:3000"
                onChange={(event) => persistApiConfig({ ...apiConfig, baseUrl: event.target.value })} />
            </div>
            <div className="field">
              <label>Platform</label>
              <input value={apiConfig.platform || 'api'} placeholder="api / qq / netease"
                onChange={(event) => persistApiConfig({ ...apiConfig, platform: event.target.value })} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button className="pill-button" onClick={() => setSettingsOpen(false)}>完成</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<SolaraPlayer />);
