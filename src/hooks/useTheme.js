import { useEffect, useState } from 'react';

export const THEME_MODES = ['light', 'dark', 'system'];

export const ACCENT_PALETTES = [
  {
    id: 'pastel-lavender',
    label: 'Pastel Lavender',
    swatch: 'linear-gradient(135deg, #ede9fe, #d1fae5)',
  },
  {
    id: 'pastel-peach',
    label: 'Pastel Peach & Sky',
    swatch: 'linear-gradient(135deg, #ffedd5, #e0f2fe)',
  },
  {
    id: 'pastel-matcha',
    label: 'Pastel Matcha',
    swatch: 'linear-gradient(135deg, #d1fae5, #fef3c7)',
  },
  {
    id: 'pastel-rose',
    label: 'Pastel Rose',
    swatch: 'linear-gradient(135deg, #fce7f3, #ede9fe)',
  },
];

export function useTheme() {
  const [themeMode, setThemeMode] = useState(() => {
    try {
      return localStorage.getItem('sk-theme-mode-v3') || 'light';
    } catch {
      return 'light';
    }
  });

  const [palette, setPalette] = useState(() => {
    try {
      return localStorage.getItem('sk-accent-palette-v3') || 'pastel-lavender';
    } catch {
      return 'pastel-lavender';
    }
  });

  const [resolvedTheme, setResolvedTheme] = useState('light');

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark = themeMode === 'dark' || (themeMode === 'system' && mediaQuery.matches);
      root.classList.toggle('dark', isDark);
      setResolvedTheme(isDark ? 'dark' : 'light');

      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', isDark ? '#15141b' : '#faf7ff');
      }
    };

    applyTheme();
    try {
      localStorage.setItem('sk-theme-mode-v3', themeMode);
    } catch {
      // Ignore storage quota errors
    }

    if (themeMode === 'system') {
      mediaQuery.addEventListener('change', applyTheme);
      return () => mediaQuery.removeEventListener('change', applyTheme);
    }
  }, [themeMode]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-palette', palette);
    try {
      localStorage.setItem('sk-accent-palette-v3', palette);
    } catch {
      // Ignore storage quota errors
    }
  }, [palette]);

  return {
    themeMode,
    setThemeMode,
    resolvedTheme,
    palette,
    setPalette,
  };
}
