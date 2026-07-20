import React from 'react';
import { THEME_OPTIONS } from '../core/appearance.js';
import { useUI } from '../store/UIContext.jsx';

export default function SettingsModal({ open, onClose }) {
  const { themePreference, setThemePreference } = useUI();

  if (!open) return null;

  return (
    <div className="gm-modal-mask" onClick={onClose}>
      <div className="gm-modal" onClick={(event) => event.stopPropagation()}>
        <h2>设置</h2>
        <p className="modal-hint">选择你喜欢的界面外观。在线音乐 API 已默认读取 .env，无需在应用内配置。</p>

        <div className="modal-field">
          <label>外观主题</label>
          <div className="theme-segment" role="radiogroup" aria-label="外观主题">
            {THEME_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={themePreference === option.id}
                className={themePreference === option.id ? 'active' : ''}
                onClick={() => setThemePreference(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <button className="gm-pill primary" onClick={onClose}>完成</button>
        </div>
      </div>
    </div>
  );
}
