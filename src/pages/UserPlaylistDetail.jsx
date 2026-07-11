import React from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import Cover from '../components/Cover.jsx';
import TrackList from '../components/TrackList.jsx';
import { durToSec } from '../core/catalog.js';
import { usePlayer } from '../store/PlayerContext.jsx';
import { useUser } from '../store/UserContext.jsx';

export default function UserPlaylistDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { playQueue } = usePlayer();
  const {
    user,
    userPlaylists,
    updatePlaylist,
    deletePlaylist,
    removeFromPlaylist,
  } = useUser();
  const playlist = userPlaylists.find((item) => item.id === id);
  const [editing, setEditing] = React.useState(false);
  const [title, setTitle] = React.useState('');

  React.useEffect(() => {
    setTitle(playlist?.title || '');
  }, [playlist?.title]);

  if (!user) return <Navigate to="/profile" replace />;
  if (!playlist) return <Navigate to="/" replace />;

  const songs = playlist.songs || [];
  const minutes = Math.round(songs.reduce((sum, item) => sum + durToSec(item.track.dur), 0) / 60);

  function saveTitle(event) {
    event?.preventDefault();
    updatePlaylist(playlist.id, { title });
    setEditing(false);
  }

  function removePlaylist() {
    if (!window.confirm(`删除歌单「${playlist.title}」？歌曲不会被删除。`)) return;
    deletePlaylist(playlist.id);
    navigate('/');
  }

  return (
    <div className="gm-page">
      <header className="gm-detail-head">
        <Cover colors={playlist.colors} seed={playlist.seed} size={180} rounded={18}
          item={songs[0]} />
        <div className="detail-meta">
          <span className="eyebrow">我的歌单</span>
          {editing ? (
            <form className="playlist-title-form" onSubmit={saveTitle}>
              <input value={title} autoFocus maxLength={28}
                onChange={(event) => setTitle(event.target.value)}
                onBlur={saveTitle} />
            </form>
          ) : (
            <h1>{playlist.title}</h1>
          )}
          <p>{playlist.subtitle || '我的自建歌单'} · {songs.length} 首 · {minutes} 分钟</p>
          <div className="detail-actions">
            <button className="gm-pill primary" disabled={!songs.length}
              onClick={() => playQueue(songs, 0)}>▶ 播放全部</button>
            <button className="gm-pill" onClick={() => setEditing(true)}>✎ 重命名</button>
            <button className="gm-pill danger" onClick={removePlaylist}>删除歌单</button>
          </div>
        </div>
      </header>

      {songs.length
        ? <TrackList items={songs} onRemove={(item) => removeFromPlaylist(playlist.id, item)} />
        : (
          <div className="gm-empty playlist-empty">
            这个歌单还是空的。去歌曲列表点「＋」添加喜欢的歌。
          </div>
        )}
    </div>
  );
}
