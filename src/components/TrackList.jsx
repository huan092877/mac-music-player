import React from 'react';
import { useNavigate } from 'react-router-dom';
import Cover from './Cover.jsx';
import { usePlayer } from '../store/PlayerContext.jsx';
import { useUser } from '../store/UserContext.jsx';
import { displayDur } from '../core/catalog.js';

/** 通用歌曲列表（QQ 音乐风格的行 hover + 双击/单击播放） */
export default function TrackList({ items, showAlbum = true, showCover = true, onRemove, startIndex = 0 }) {
  const { current, playing, playItem } = usePlayer();
  const { user, userPlaylists, isFavorite, toggleFavorite, addToPlaylist, createPlaylist } = useUser();
  const navigate = useNavigate();

  function handleLike(event, item) {
    event.stopPropagation();
    // 未登录时引导去个人中心登录
    if (!toggleFavorite(item)) navigate('/profile');
  }

  function handleAddToPlaylist(event, item) {
    event.stopPropagation();
    if (!user) {
      navigate('/profile');
      return;
    }
    let playlist = userPlaylists[0];
    if (!playlist) {
      createPlaylist('我的歌单', [item]);
    } else {
      if (userPlaylists.length > 1) {
        const options = userPlaylists.map((p, index) => `${index + 1}. ${p.title}`).join('\n');
        const picked = Number(window.prompt(`添加到哪个歌单？\n${options}`, '1'));
        playlist = userPlaylists[picked - 1];
      }
      if (playlist) addToPlaylist(playlist.id, item);
    }
  }

  if (!items?.length) {
    return <div className="gm-empty">暂无歌曲</div>;
  }

  return (
    <div className="gm-tracklist">
      <div className={`gm-track-head ${showAlbum ? 'with-album' : ''}`}>
        <span className="col-index">#</span>
        <span>歌曲</span>
        {showAlbum && <span>专辑</span>}
        <span className="col-dur">时长</span>
      </div>
      {items.map((item, index) => {
        const active = current && (item === current || (item.track.id && item.track.id === current.track.id));
        return (
          <div key={`${item.track.id || item.track.title}-${index}`}
            className={`gm-track-row ${showAlbum ? 'with-album' : ''} ${active ? 'active' : ''}`}
            onDoubleClick={() => playItem(item, items)}>
            <span className="col-index">
              <span className="index-num">{active && playing ? '' : startIndex + index + 1}</span>
              {active && playing && <span className="playing-bars"><i /><i /><i /></span>}
              <button className="row-play" title="播放"
                onClick={() => playItem(item, items)}>▶</button>
            </span>
            <span className="col-title">
              {showCover && <Cover item={item} size={40} rounded={8} />}
              <span className="title-text">
                <strong>{item.track.title}</strong>
                <small>{item.track.artist || item.album.artist}{item.track.explicit ? ' · E' : ''}</small>
              </span>
            </span>
            {showAlbum && <span className="col-album">{item.track.album || item.album.title}</span>}
            <span className="col-dur">
              <button className={`row-like ${isFavorite(item) ? 'liked' : ''}`}
                title={isFavorite(item) ? '取消喜欢' : '我喜欢'}
                onClick={(event) => handleLike(event, item)}>
                {isFavorite(item) ? '♥' : '♡'}
              </button>
              <button className="row-add" title="添加到我的歌单"
                onClick={(event) => handleAddToPlaylist(event, item)}>＋</button>
              {displayDur(item.track.dur)}
              {onRemove && (
                <button className="row-remove" title="移除" onClick={() => onRemove(item)}>✕</button>
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}
