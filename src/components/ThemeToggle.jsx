export function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      className="theme-toggle"
      onClick={onToggle}
      aria-label={isDark ? '切換到淺色模式' : '切換到深色模式'}
      data-testid="theme-toggle"
    >
      <div className="theme-toggle-knob">
        {isDark ? '🌙' : '☀️'}
      </div>
    </button>
  )
}
