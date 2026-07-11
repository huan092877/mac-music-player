import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { applyResolvedTheme, loadThemePreference, resolveTheme } from './core/appearance.js';
import { PlayerProvider } from './store/PlayerContext.jsx';
import { UserProvider } from './store/UserContext.jsx';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/pages.css';

// 首屏前同步主题，避免闪一下再切换
applyResolvedTheme(resolveTheme(loadThemePreference()));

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
