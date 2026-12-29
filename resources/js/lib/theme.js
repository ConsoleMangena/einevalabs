import { useEffect, useState } from 'react';

const STORAGE_KEY = 'eineva-theme';
const EVENT_NAME = 'eineva-theme-change';

export function getCurrentTheme() {
  if (typeof document === 'undefined') return 'light';
  const attr = document.documentElement.dataset.theme;
  if (attr === 'dark' || attr === 'light') return attr;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch (e) {
    // Ignore storage errors
  }
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export function applyTheme(theme, persist = true) {
  if (typeof document === 'undefined') return;
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  document.documentElement.classList.toggle('dark', next === 'dark');
  document.documentElement.style.colorScheme = next;

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // Ignore storage errors (private mode / blocked storage)
    }
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', next === 'dark' ? '#0A0A0A' : '#FFFFFF');
  }

  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: next }));
}

export function toggleCurrentTheme() {
  const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(next, true);
  return next;
}

export function useTheme() {
  const [theme, setTheme] = useState(getCurrentTheme);

  useEffect(() => {
    setTheme(getCurrentTheme());

    const onCustom = (e) => {
      setTheme(e.detail === 'dark' ? 'dark' : 'light');
    };
    const onStorage = (e) => {
      if (e.key !== STORAGE_KEY) return;
      if (e.newValue === 'dark' || e.newValue === 'light') {
        applyTheme(e.newValue, false);
      } else if (e.newValue === null) {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark ? 'dark' : 'light', false);
      }
    };

    const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    const onMediaChange = (e) => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'dark' || saved === 'light') return;
      } catch (err) {
        // Ignore storage errors
      }
      applyTheme(e.matches ? 'dark' : 'light', false);
    };

    window.addEventListener(EVENT_NAME, onCustom);
    window.addEventListener('storage', onStorage);
    if (mq && mq.addEventListener) mq.addEventListener('change', onMediaChange);

    return () => {
      window.removeEventListener(EVENT_NAME, onCustom);
      window.removeEventListener('storage', onStorage);
      if (mq && mq.removeEventListener) mq.removeEventListener('change', onMediaChange);
    };
  }, []);

  return { theme, isDark: theme === 'dark', toggleTheme: toggleCurrentTheme };
}
