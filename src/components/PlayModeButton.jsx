import React from 'react';
import { usePlayer, PLAY_MODES } from '../store/PlayerContext.jsx';

/** 播放模式按钮：点击弹出「循环播放 / 随机播放 / 单曲循环」选择菜单 */
export default function PlayModeButton() {
  const { playMode, setPlayMode } = usePlayer();
  const [open, setOpen] = React.useState(false);
  const wrapRef = React.useRef(null);
  const mode = PLAY_MODES.find((m) => m.id === playMode) || PLAY_MODES[0];

  // 点击菜单外部时收起
  React.useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => {
      if (!wrapRef.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [open]);

  return (
    <div className="pb-mode-wrap" ref={wrapRef}>
      <button className={`pb-btn ${open ? 'active' : ''}`}
        title={`播放模式：${mode.label}`}
        onClick={() => setOpen((v) => !v)}>
        {mode.icon}
      </button>
      {open && (
        <div className="pb-mode-menu">
          {PLAY_MODES.map((m) => (
            <button key={m.id} className={m.id === playMode ? 'active' : ''}
              onClick={() => { setPlayMode(m.id); setOpen(false); }}>
              <span className="mode-icon">{m.icon}</span>
              <span className="mode-label">{m.label}</span>
              {m.id === playMode && <span className="mode-check">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
