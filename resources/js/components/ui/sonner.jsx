import { Toaster as SonnerToaster } from 'sonner';

function Toaster(props) {
  return (
    <SonnerToaster
      data-slot="toaster"
      position="top-right"
      richColors
      closeButton
      toastOptions={{
        style: {
          background: 'var(--card)',
          color: 'var(--foreground)',
          border: '1px solid var(--border)',
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
