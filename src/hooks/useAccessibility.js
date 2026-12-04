import { useState, useEffect } from 'react';

const STORAGE_KEY = 'decathlon_smart_a11y_v1';

const DEFAULT_SETTINGS = {
  simplifiedMode: false,
  fontSize: 'normal', // 'normal' | 'lg' | 'xl'
  highContrast: false,
};

export function useAccessibility() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors in restricted environments
    }

    const root = document.documentElement;
    root.classList.remove('a11y-font-lg', 'a11y-font-xl', 'a11y-simplified', 'a11y-high-contrast');

    if (settings.fontSize === 'lg') root.classList.add('a11y-font-lg');
    if (settings.fontSize === 'xl') root.classList.add('a11y-font-xl');
    if (settings.simplifiedMode) root.classList.add('a11y-simplified');
    if (settings.highContrast) root.classList.add('a11y-high-contrast');
  }, [settings]);

  const toggleSimplified = () =>
    setSettings((prev) => ({ ...prev, simplifiedMode: !prev.simplifiedMode }));

  const toggleHighContrast = () =>
    setSettings((prev) => ({ ...prev, highContrast: !prev.highContrast }));

  const setFontSize = (fontSize) =>
    setSettings((prev) => ({ ...prev, fontSize }));

  const resetAll = () => setSettings(DEFAULT_SETTINGS);

  return {
    settings,
    toggleSimplified,
    toggleHighContrast,
    setFontSize,
    resetAll,
  };
}
