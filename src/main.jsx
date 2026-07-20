import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import appIconUrl from '../assets/app-icon.png';
import { applyResolvedTheme, loadThemePreference, resolveTheme } from './core/appearance.js';
import { PlayerProvider } from './store/PlayerContext.jsx';
import { UserProvider } from './store/UserContext.jsx';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/pages.css';

// 首屏前同步主题，避免闪一下再切换
applyResolvedTheme(resolveTheme(loadThemePreference()));

const favicon = document.querySelector("link[rel='icon']") || document.createElement('link');
favicon.rel = 'icon';
favicon.type = 'image/png';
favicon.href = appIconUrl;
document.head.appendChild(favicon);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <UserProvider>
        <PlayerProvider>
          <App />
        </PlayerProvider>
      </UserProvider>
    </HashRouter>
  </React.StrictMode>,
);
