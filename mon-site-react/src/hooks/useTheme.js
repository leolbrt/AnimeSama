import { useEffect, useState } from 'react';

export default function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  function changerTheme() {
    setTheme((ancien) => (ancien === 'dark' ? 'light' : 'dark'));
  }

  return { theme, changerTheme };
}
