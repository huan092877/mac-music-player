/* Cookie Music — 浅色 / 深色 / 跟随系统 */

const LS_KEY = 'gm-appearance-v1';
export const THEME_OPTIONS = [
  { id: 'system', label: '跟随系统' },
  { id: 'dark', label: '深色' },
  { id: 'light', label: '浅色' },
];

function readStored() {
  try {
    const value = localStorage.getItem(LS_KEY);
    if (value === 'light' || value === 'dark' || value === 'system') return value;
  } catch (e) {
    /* ignore */
  }
  return 'system';
}

export function loadThemePreference() {
  return readStored();
}

export function saveThemePreference(preference) {
  const next = THEME_OPTIONS.some((item) => item.id === preference) ? preference : 'system';
  localStorage.setItem(LS_KEY, next);
  return next;
}

export function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function resolveTheme(preference = loadThemePreference()) {
  return preference === 'system' ? getSystemTheme() : preference;
}

/** 把解析后的主题写到 <html data-theme>，并派发变更事件 */
export function applyResolvedTheme(resolved) {
  const theme = resolved === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;
  window.dispatchEvent(new CustomEvent('gm-theme-changed', { detail: { theme } }));
  return theme;
}

export function applyThemePreference(preference) {
  const stored = saveThemePreference(preference);
  return { preference: stored, theme: applyResolvedTheme(resolveTheme(stored)) };
}

/** 启动时同步一次；返回取消监听的函数 */
export function initAppearance() {
  const preference = loadThemePreference();
  applyResolvedTheme(resolveTheme(preference));

  const media = window.matchMedia('(prefers-color-scheme: light)');
  const onSystemChange = () => {
    if (loadThemePreference() === 'system') {
      applyResolvedTheme(getSystemTheme());
    }
  };
  media.addEventListener('change', onSystemChange);
  return () => media.removeEventListener('change', onSystemChange);
}

export function getResolvedTheme() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}
