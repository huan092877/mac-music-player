import React from 'react';
import * as apiProvider from '../core/apiProvider.js';
import { THEME_OPTIONS } from '../core/appearance.js';
import { useUI } from '../store/UIContext.jsx';

export default function SettingsModal({ open, onClose }) {
  const [config, setConfig] = React.useState(() => apiProvider.loadConfig());
  const { themePreference, setThemePreference } = useUI();

  if (!open) return null;

  function persist(next) {
    setConfig(apiProvider.saveConfig(next));
  }

  return (
    <div className="gm-modal-mask" onClick={onClose}>
      <div className="gm-modal" onClick={(event) => event.stopPropagation()}>
        <h2>设置</h2>
        <p className="modal-hint">配置外观主题与在线音乐 API。接口契约见 docs/API_PROVIDER.md。</p>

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

        <div className="modal-row">
          <span>启用 API 获取音乐</span>
          <input type="checkbox" checked={config.enabled}
            onChange={(event) => persist({ ...config, enabled: event.target.checked })} />
        </div>

        <div className="modal-field">
          <label>API Base URL（本项目中间层默认 http://localhost:3001）</label>
          <input value={config.baseUrl || ''} placeholder="http://localhost:3001"
            onChange={(event) => persist({ ...config, baseUrl: event.target.value })} />
        </div>

        <div className="modal-field">
          <label>Platform</label>
          <input value={config.platform || 'api'} placeholder="netease / tencent / kugou"
            onChange={(event) => persist({ ...config, platform: event.target.value })} />
        </div>

        <div className="modal-field">
          <label>AudD API Token（听歌识曲，audd.io 免费注册获取）</label>
          <input value={config.auddToken || ''} placeholder="填入后顶栏 🎤 可用"
            onChange={(event) => persist({ ...config, auddToken: event.target.value.trim() })} />
        </div>

        <div className="modal-actions">
          <button className="gm-pill primary" onClick={onClose}>完成</button>
        </div>
      </div>
    </div>
  );
}
