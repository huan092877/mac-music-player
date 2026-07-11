/* Cookie Music — UI 动作与外观主题 */
import React from 'react';
import {
  applyThemePreference,
  getResolvedTheme,
  initAppearance,
  loadThemePreference,
} from '../core/appearance.js';

const UIContext = React.createContext({
  openSettings: () => {},
  themePreference: 'system',
  theme: 'dark',
  setThemePreference: () => {},
});

export function UIProvider({ openSettings, children }) {
  const [themePreference, setThemePreferenceState] = React.useState(() => loadThemePreference());
  const [theme, setTheme] = React.useState(() => getResolvedTheme());

  React.useEffect(() => {
    const dispose = initAppearance();
    setTheme(getResolvedTheme());

    function onThemeChanged(event) {
      setTheme(event.detail?.theme || getResolvedTheme());
    }
    window.addEventListener('gm-theme-changed', onThemeChanged);
    return () => {
      dispose();
      window.removeEventListener('gm-theme-changed', onThemeChanged);
    };
  }, []);

  const setThemePreference = React.useCallback((preference) => {
    const next = applyThemePreference(preference);
    setThemePreferenceState(next.preference);
    setTheme(next.theme);
  }, []);

  const value = React.useMemo(() => ({
    openSettings,
    themePreference,
    theme,
    setThemePreference,
  }), [openSettings, themePreference, theme, setThemePreference]);

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  return React.useContext(UIContext);
}
