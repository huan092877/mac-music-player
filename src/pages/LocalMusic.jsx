import React from 'react';
import TrackList from '../components/TrackList.jsx';
import { usePlayer } from '../store/PlayerContext.jsx';

export default function LocalMusic() {
  const { localTracks, importFiles, playQueue, removeLocalTrack } = usePlayer();
  const fileInputRef = React.useRef(null);
  const [dragOver, setDragOver] = React.useState(false);

  async function handleFiles(files) {
    const items = await importFiles(files);
    if (items.length) playQueue(items, 0);
  }

  return (
    <div className="gm-page"
      onDragOver={(event) => { event.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragOver(false);
        handleFiles(event.dataTransfer.files);
      }}>
      <input ref={fileInputRef} type="file" hidden multiple
        accept="audio/*,.mp3,.m4a,.aac,.wav,.flac,.ogg,.opus"
        onChange={(event) => { handleFiles(event.target.files); event.target.value = ''; }} />

      <div className="gm-page-title-row">
        <h2 className="gm-page-title">本地音乐</h2>
        <div className="detail-actions">
          {localTracks.length > 0 && (
            <button className="gm-pill primary" onClick={() => playQueue(localTracks, 0)}>▶ 播放全部</button>
          )}
          <button className="gm-pill" onClick={() => fileInputRef.current?.click()}>＋ 导入文件</button>
        </div>
      </div>

      {localTracks.length
        ? <TrackList items={localTracks} showAlbum={false} onRemove={removeLocalTrack} />
        : (
          <div className={`gm-dropzone ${dragOver ? 'over' : ''}`}
            onClick={() => fileInputRef.current?.click()} role="button">
            <span className="drop-icon">⬇</span>
            <strong>拖拽音频文件到这里，或点击选择文件</strong>
            <small>支持 mp3 / m4a / aac / wav / flac / ogg / opus，导入后立即真实播放</small>
          </div>
        )}
    </div>
  );
}
