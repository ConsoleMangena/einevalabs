import { useEffect, useState } from 'react';

/**
 * Tri-state theme preference: 'light' | 'dark' | 'system'.
 *
 * Contract with the inline script in resources/views/app.blade.php:
 *   localStorage['eineva-theme'] holds 'light' | 'dark' | 'system'.
 *   saved 'light' -> light, saved 'dark' -> dark, anything else ('system',
 *   unset, unreadable) -> resolved via
 *   matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'.
 *
 * getCurrentTheme() returns the stored preference; resolveTheme() turns it
 * into the concrete theme actually painted on <html data-theme="...">.
 */

const STORAGE_KEY = 'eineva-theme';
const EVENT_NAME = 'eineva-theme-change';
const MEDIA_QUERY = '(prefers-color-scheme: light)';

function systemTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'dark';
  }
  return window.matchMedia(MEDIA_QUERY).matches ? 'light' : 'dark';
}

/** The stored preference: 'light' | 'dark' | 'system' ('system' when unset/invalid). */
export function getCurrentTheme() {
  if (typeof window === 'undefined') return 'system';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
  } catch (e) {
    // Storage blocked (private mode) — fall through to 'system'.
  }
  return 'system';
}

/** Resolve a preference to the concrete theme painted on the document. */
export function resolveTheme(preference) {
  if (preference === 'light' || preference === 'dark') return preference;
  return systemTheme();
}

function paintResolved(resolved) {
  document.documentElement.dataset.theme = resolved;
  document.documentElement.classList.toggle('dark', resolved === 'dark');
  document.documentElement.style.colorScheme = resolved;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', resolved === 'dark' ? '#0A0A0A' : '#FFFFFF');
  }
}

let mediaListened = false;

/**
 * Track OS theme changes live, but only while the preference is 'system' —
 * an explicit 'light'/'dark' choice always wins over the OS.
 */
function ensureMediaListener() {
  if (mediaListened || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return;
  }
  mediaListened = true;
  const mql = window.matchMedia(MEDIA_QUERY);
  const onChange = () => {
    if (getCurrentTheme() !== 'system') return;
    applyTheme('system', false);
  };
  if (typeof mql.addEventListener === 'function') {
    mql.addEventListener('change', onChange);
  } else if (typeof mql.addListener === 'function') {
    mql.addListener(onChange); // legacy Safari
  }
}

export function applyTheme(theme, persist = true) {
  if (typeof document === 'undefined') return;
  const preference = theme === 'light' || theme === 'dark' ? theme : 'system';
  paintResolved(resolveTheme(preference));

  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, preference);
    } catch (e) {
      // Ignore storage errors (private mode / blocked storage)
    }
  }

  ensureMediaListener();
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: preference }));
}

/** Cycle light -> dark -> system -> light. */
export function toggleCurrentTheme() {
  const current = getCurrentTheme();
  const next = current === 'light' ? 'dark' : current === 'dark' ? 'system' : 'light';
  applyTheme(next, true);
  return next;
}

export function useTheme() {
  const [theme, setTheme] = useState(getCurrentTheme);
  const [resolved, setResolved] = useState(() => resolveTheme(getCurrentTheme()));

  useEffect(() => {
    const onCustom = (e) => {
      const preference = e.detail === 'light' || e.detail === 'dark' ? e.detail : 'system';
      setTheme(preference);
      setResolved(resolveTheme(preference));
    };
    const onStorage = (e) => {
      if (e.key !== STORAGE_KEY) return;
      // Cross-tab: mirror the other tab's preference without re-persisting
      // (avoids storage-event ping-pong). 'system', null and invalid values
      // all resolve through the OS media query, per the blade contract.
      applyTheme(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'system', false);
    };

    window.addEventListener(EVENT_NAME, onCustom);
    window.addEventListener('storage', onStorage);

    // Re-apply on mount so the painted theme always matches the stored
    // preference, even if the inline script and this module drift apart.
    // Dispatches EVENT_NAME, which syncs the state above.
    applyTheme(getCurrentTheme(), false);
    ensureMediaListener();

    return () => {
      window.removeEventListener(EVENT_NAME, onCustom);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return {
    theme, // preference: 'light' | 'dark' | 'system'
    resolvedTheme: resolved, // concrete painted theme: 'light' | 'dark'
    isDark: resolved === 'dark',
    toggleTheme: toggleCurrentTheme,
    setTheme: (next) => applyTheme(next, true),
  };
}
