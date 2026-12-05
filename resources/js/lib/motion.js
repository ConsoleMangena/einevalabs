import { useEffect, useState } from 'react';

/* Motion hooks.

   The only JavaScript in the motion system. Everything else — the scroll
   reveals, the hover micro-interactions, the entrance — is CSS. This file
   exists for the one thing CSS cannot know: whether the header is currently
   off the top of the document.

   Rules it keeps: one passive listener, one rAF per frame no matter how many
   scroll events arrive, and a full teardown. It re-reads on mount, so an
   Inertia visit that lands mid-page (preserveScroll, a back navigation, a
   `#anchor` link) paints the right header state on the first frame instead of
   waiting for a scroll event that will never come. */

/* After this much scroll the header is considered scrolled. 40px is past the
   first line of body copy on every breakpoint, so the tone change reads as
   "the page has started" rather than as a twitch at the first wheel notch. */
export const SCROLL_THRESHOLD = 40;

/**
 * Tracks whether the document is scrolled past `threshold`.
 *
 * Returns a boolean for the caller to render; it flips at most once per
 * crossing, so scrolling does not re-render the layout every frame. Safe with
 * the mobile menu open: Radix locks the body scroll without changing
 * window.scrollY, so the header keeps the state it had when the sheet opened.
 */
export function useScrolledHeader(threshold = SCROLL_THRESHOLD) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      const next = window.scrollY > threshold;
      setScrolled((previous) => (previous === next ? previous : next));
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(read);
    };

    // The page can already be scrolled when this mounts: read before waiting.
    read();

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('pageshow', schedule);
    document.addEventListener('inertia:navigate', schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pageshow', schedule);
      document.removeEventListener('inertia:navigate', schedule);
    };
  }, [threshold]);

  return scrolled;
}

export default useScrolledHeader;
