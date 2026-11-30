import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';

/** Thin top progress bar on Inertia navigations. */
export default function ProgressBar() {
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timer;
    const start = () => {
      setActive(true);
      setProgress(20);
      timer = setInterval(() => setProgress((p) => Math.min(90, p + Math.random() * 10)), 200);
    };
    const finish = () => {
      clearInterval(timer);
      setProgress(100);
      setTimeout(() => setActive(false), 200);
      setTimeout(() => setProgress(0), 500);
    };
    router.on('start', start);
    router.on('finish', finish);
    return () => {
      clearInterval(timer);
      router.off('start', start);
      router.off('finish', finish);
    };
  }, []);

  if (!active) return null;
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed', top: 0, left: 0, zIndex: 2000, height: 3,
        width: `${progress}%`, background: 'var(--color-red, #FF5A5F)',
        transition: 'width 0.2s ease-out', borderRadius: '0 2px 2px 0',
      }}
    />
  );
}
