import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'sk-theme-v4';

function initialIsDark() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved === 'dark';
  } catch {
    // Storage can be blocked; fall through to the system setting.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function useTheme() {
  const [isDark, setIsDark] = useState(initialIsDark);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    const next = !isDark;
    setIsDark(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      // The choice still applies for this visit.
    }
  }, [isDark]);

  return { isDark, toggleTheme };
}
