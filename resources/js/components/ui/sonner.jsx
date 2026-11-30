import { Toaster as SonnerToaster } from 'sonner';

function Toaster({ ...props }) {
  return (
    <SonnerToaster
      data-slot="toaster"
      theme="light"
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
