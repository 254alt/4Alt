import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'system' | 'light' | 'dark';

declare global {
  interface Window {
    AndroidBridge?: {
      setThemeMode?: (mode: string) => void;
      isSystemDark?: () => boolean;
      copyText?: (value: string) => boolean;
    };
    __onAndroidSystemDark?: (isDark: boolean) => void;
  }
}

const STORAGE_KEY = '4lt_theme_mode';

function readStoredMode(): ThemeMode {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === 'light' || val === 'dark' || val === 'system') {
      return val;
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'system';
}

export function useTheme() {
  const [mode, setModeState] = useState<ThemeMode>(readStoredMode);

  // System matches the #1c1510 screenshot palette; White is #ffffff; Dark is pure #000000
  const isDarkSurface = mode === 'dark' || mode === 'system';

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', mode);

    if (isDarkSurface) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const bgHex =
      mode === 'dark' ? '#000000' : mode === 'light' ? '#ffffff' : '#1c1510';
    let themeColorMeta = document.querySelector('meta[name="theme-color"][data-dynamic="true"]');
    if (!themeColorMeta) {
      themeColorMeta = document.createElement('meta');
      themeColorMeta.setAttribute('name', 'theme-color');
      themeColorMeta.setAttribute('data-dynamic', 'true');
      document.head.appendChild(themeColorMeta);
    }
    themeColorMeta.setAttribute('content', bgHex);

    window.AndroidBridge?.setThemeMode?.(mode);
  }, [mode, isDarkSurface]);

  const setThemeMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage error
    }
  }, []);

  return { mode, setThemeMode, isDark: isDarkSurface };
}
