import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import Cover from '../components/Cover.jsx';
import TrackList from '../components/TrackList.jsx';
import { playlistById } from '../core/catalog.js';
import { usePlayer } from '../store/PlayerContext.jsx';

const FIXED_PLAYLIST_ID = 'music-master-fixed';
const HIDDEN_FIXED_SONGS_KEY = 'gm-hidden-fixed-songs';

function readHiddenFixedSongs() {
  try {
    return JSON.parse(localStorage.getItem(HIDDEN_FIXED_SONGS_KEY) || '[]');
  } catch {
    return [];
  }
}

export default function PlaylistDetail() {
  const { id } = useParams();
  const playlist = playlistById[id];
  const { playQueue } = usePlayer();
  const isFixedPlaylist = id === FIXED_PLAYLIST_ID;
  const [hiddenFixedSongs, setHiddenFixedSongs] = React.useState(() => readHiddenFixedSongs());
  const hiddenSet = React.useMemo(() => new Set(hiddenFixedSongs), [hiddenFixedSongs]);

  if (!playlist) return <Navigate to="/" replace />;

  const songs = isFixedPlaylist
    ? playlist.songs.filter((item) => !hiddenSet.has(item.track.id))
    : playlist.songs;
  const minutes = Math.round(songs.reduce((sum, item) => {
    const [m, s] = String(item.track.dur || '0:00').split(':').map(Number);
    return sum + (m || 0) * 60 + (s || 0);
  }, 0) / 60);

  function removeFixedSong(item) {
    if (!isFixedPlaylist) return;
    if (!window.confirm(`删除「${item.track.title}」？这会从固定资源列表隐藏，不会删除磁盘文件。`)) return;
    const next = [...new Set([...hiddenFixedSongs, item.track.id])];
    setHiddenFixedSongs(next);
    localStorage.setItem(HIDDEN_FIXED_SONGS_KEY, JSON.stringify(next));
  }

  function restoreFixedSongs() {
    setHiddenFixedSongs([]);
    localStorage.removeItem(HIDDEN_FIXED_SONGS_KEY);
  }

  return (
    <div className="gm-page">
      <header className="gm-detail-head">
        <Cover colors={playlist.colors} seed={playlist.seed} size={180} rounded={18}
          artistName={songs[0]?.album.artist || playlist.songs[0]?.album.artist}
          albumTitle={songs[0]?.album.title || playlist.songs[0]?.album.title} />
        <div className="detail-meta">
          <span className="eyebrow">歌单</span>
          <h1>{playlist.title}</h1>
          <p>{playlist.subtitle} · {songs.length} 首 · {minutes} 分钟</p>
          <div className="detail-actions">
            <button className="gm-pill primary" onClick={() => playQueue(songs, 0)}>▶ 播放全部</button>
            <button className="gm-pill" onClick={() => {
              const shuffled = [...songs].sort(() => Math.random() - 0.5);
              playQueue(shuffled, 0);
            }}>⤨ 随机播放</button>
            {isFixedPlaylist && hiddenFixedSongs.length > 0 && (
              <button className="gm-pill" onClick={restoreFixedSongs}>恢复已删条目</button>
            )}
          </div>
        </div>
      </header>
      <TrackList items={songs} onRemove={isFixedPlaylist ? removeFixedSong : undefined} />
    </div>
  );
}
