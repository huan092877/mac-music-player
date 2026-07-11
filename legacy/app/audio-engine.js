/* GuoMusic macOS — real audio playback bridge */
(function () {
  const AUDIO_EXT_RE = /\.(mp3|m4a|aac|wav|flac|ogg|opus)$/i;

  function hasPlayableSource(item) {
    return !!(item && item.track && (item.track.url || item.track.src || item.track.objectUrl));
  }

  function getTrackSource(item) {
    if (!item || !item.track) return '';
    return item.track.objectUrl || item.track.url || item.track.src || '';
  }

  function titleFromFile(file) {
    return file.name.replace(AUDIO_EXT_RE, '').replace(/[_-]+/g, ' ').trim() || file.name;
  }

  function fileToQueueItem(file, index) {
    return {
      album: {
        id: 'local-library',
        title: '本地音乐',
        artist: 'Local Files',
        year: new Date().getFullYear(),
        colors: ['#30D158', '#0A84FF'],
        seed: 'Local Music',
      },
      track: {
        n: index + 1,
        title: titleFromFile(file),
        dur: '0:00',
        fileName: file.name,
        objectUrl: URL.createObjectURL(file),
        local: true,
      },
    };
  }

  function useAudioEngine({ current, playing, volume, pos, setPos, setPlaying, onEnded }) {
    const audioRef = React.useRef(null);
    const onEndedRef = React.useRef(onEnded);
    const setPosRef = React.useRef(setPos);
    const setPlayingRef = React.useRef(setPlaying);
    const currentRef = React.useRef(current);
    const [duration, setDuration] = React.useState(null);
    const [sourceReady, setSourceReady] = React.useState(false);
    const [resolving, setResolving] = React.useState(false);

    onEndedRef.current = onEnded;
    setPosRef.current = setPos;
    setPlayingRef.current = setPlaying;
    currentRef.current = current;

    React.useEffect(() => {
      const audio = new Audio();
      audio.preload = 'metadata';
      audioRef.current = audio;

      const handleTime = () => {
        if (!audio.duration || !isFinite(audio.duration)) return;
        setPosRef.current(audio.currentTime / audio.duration);
      };
      const handleMeta = () => {
        if (!audio.duration || !isFinite(audio.duration)) return;
        setDuration(audio.duration);
        const item = currentRef.current;
        if (item && item.track && item.track.local && window.GM_EXTRA) {
          item.track.dur = window.GM_EXTRA.clockFmt(audio.duration);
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

    React.useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;

      let cancelled = false;
      const src = getTrackSource(current);
      setDuration(null);
      setSourceReady(!!src);
      setResolving(false);

      if (!src) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
        if (current && current.track && window.GM_API_PROVIDER) {
          setResolving(true);
          window.GM_API_PROVIDER.getMediaSource(current)
            .then((source) => {
              if (cancelled || !source?.url) return;
              current.track.url = source.url;
              current.track.headers = source.headers || {};
              audio.src = source.url;
              audio.currentTime = 0;
              audio.load();
              setSourceReady(true);
              if (playing) audio.play().catch(() => setPlayingRef.current(false));
            })
            .catch(() => {
              if (!cancelled) setPlayingRef.current(false);
            })
            .finally(() => {
              if (!cancelled) setResolving(false);
            });
        }
        return () => { cancelled = true; };
      }

      if (audio.src !== src) {
        audio.pause();
        audio.src = src;
        audio.currentTime = 0;
        audio.load();
      }
      return () => { cancelled = true; };
    }, [current]);

    React.useEffect(() => {
      const audio = audioRef.current;
      if (!audio || !sourceReady) return;

      if (playing) {
        const run = async () => {
          try {
            await audio.play();
          } catch (e) {
            setPlayingRef.current(false);
          }
        };
        run();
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

    return { duration, sourceReady, resolving, seek, hasPlayableSource: hasPlayableSource(current) };
  }

  window.GM_AUDIO = { fileToQueueItem, hasPlayableSource, useAudioEngine };
})();
