import { useEffect, useState } from 'react';

const KEY = 'theme';
const media = window.matchMedia('(prefers-color-scheme: dark)');

const systemTheme = () => (media.matches ? 'dark' : 'light');

const useTheme = () => {
  const [saved, setSaved] = useState(() => localStorage.getItem(KEY));
  const [system, setSystem] = useState(systemTheme);
  const theme = saved || system;

  const onSystemChange = () => setSystem(systemTheme());

  const subscribe = () => {
    media.addEventListener('change', onSystemChange);
    return () => media.removeEventListener('change', onSystemChange);
  };

  const applyTheme = () => {
    document.documentElement.dataset.theme = theme;
  };

  useEffect(subscribe, []);
  useEffect(applyTheme, [theme]);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(KEY, next);
    setSaved(next);
  };

  const resetToSystem = () => {
    localStorage.removeItem(KEY);
    setSaved(null);
  };

  return { theme, isManual: Boolean(saved), toggle, resetToSystem };
};

export default useTheme;
