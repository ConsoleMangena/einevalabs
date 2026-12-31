import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/lib/theme';

const ICONS = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const Icon = ICONS[theme] ?? Monitor;
  // Static-ish label that states the current state instead of a changing
  // action label: no aria-pressed, so screen readers never announce a
  // contradictory "pressed" state alongside it.
  const label = `Theme: ${theme}. Activate to change.`;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`el-theme-btn ${className}`.trim()}
      aria-label={label}
      title={label}
    >
      <Icon size={17} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
