function ThemeSwitcher({ theme, onToggleTheme }) {
  return (
    <button onClick={onToggleTheme}>
      Theme: {theme}
    </button>
  );
}

export default ThemeSwitcher;