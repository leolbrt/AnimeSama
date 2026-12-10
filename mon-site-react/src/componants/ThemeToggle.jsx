import useTheme from '../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, changerTheme } = useTheme();

  return (
    <button type="button" onClick={changerTheme} aria-pressed={theme === 'dark'}>
      {theme === 'dark' ? 'Thème clair' : 'Thème sombre'}
    </button>
  );
}