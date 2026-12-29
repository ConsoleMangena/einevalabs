import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/lib/theme';

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`el-theme-btn ${className}`.trim()}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
    >
      {isDark ? (
        <Sun size={17} strokeWidth={2} aria-hidden="true" />
      ) : (
        <Moon size={17} strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  );
}
