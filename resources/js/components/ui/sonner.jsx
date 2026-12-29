import { Toaster as SonnerToaster } from 'sonner';
import { useTheme } from '@/lib/theme';

function Toaster({ ...props }) {
  const { theme } = useTheme();

  return (
    <SonnerToaster
      data-slot="toaster"
      theme={theme}
      position="bottom-right"
      className="toaster group"
      style={{
        '--normal-bg': 'var(--card)',
        '--normal-text': 'var(--card-foreground)',
        '--normal-border': 'var(--border)',
      }}
      {...props}
    />
  );
}

export { Toaster };
