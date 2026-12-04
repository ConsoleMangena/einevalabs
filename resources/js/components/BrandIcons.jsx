/* EINEVA Labs icon set.

   Drawn in the same language as the logo in public/assets/logo: 45° angles,
   miter joins, and circuit traces that finish in a node. Every icon is a
   stroke drawing on a 24 grid, so it takes its colour from currentColor and
   scales without a second asset.

   Nothing here is fetched over the wire — they are inlined at build time and
   hidden from assistive tech, so a decorative icon never reads aloud. */

function Svg({ size = 20, children, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

/* The house mark: the logo's red chevron with its circuit trace and node,
   kept as SVG so it can sit inside a headline and still be crisp. */
export function Mark({ className = 'm-mark' }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" focusable="false">
        <path d="M3.4 5.2h9.8L23 16 13.2 26.8H3.4L13.2 16z" fill="currentColor" />
        <path d="M23 16h4.6" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="29.2" cy="16" r="1.9" fill="currentColor" />
      </svg>
    </span>
  );
}

/* Software engineering: angle brackets round a trace, the node on top like a
   wire leaving the board. */
export function CodeIcon(props) {
  return (
    <Svg {...props}>
      <path d="M8.8 7 3.6 12l5.2 5" />
      <path d="M15.2 7l5.2 5-5.2 5" />
      <path d="M13 8.4l-2 7.2" />
      <circle cx="14" cy="6.6" r="1.3" fill="currentColor" stroke="none" />
    </Svg>
  );
}

/* Immersive CGI & film: a wireframe volume, the thing we render. */
export function RenderIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 2.8 20.4 7.4v9.2L12 21.2 3.6 16.6V7.4z" />
      <path d="M12 12 20.4 7.4M12 12 3.6 7.4M12 12v9.2" strokeOpacity="0.5" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </Svg>
  );
}

/* Cybersecurity: the shield, keyhole first, because we hold the line as well
   as test it. */
export function ShieldIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 2.9 20 6.3v6.2c0 3.9-3.1 6.6-8 8.6-4.9-2-8-4.7-8-8.6V6.3z" />
      <circle cx="12" cy="10" r="1.9" />
      <path d="M12 11.9v3.8" />
    </Svg>
  );
}

/* Assess: a surveyor's reticle — what we aim before we measure. */
export function ScopeIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 1.8v3.4M12 18.8v3.4M1.8 12h3.4M18.8 12h3.4" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </Svg>
  );
}

/* Build: two modules joined by a trace. */
export function BuildIcon(props) {
  return (
    <Svg {...props}>
      <rect x="3.4" y="13.4" width="7.2" height="7.2" />
      <rect x="13.4" y="3.4" width="7.2" height="7.2" />
      <path d="M10.6 17h3.4a1.4 1.4 0 0 0 1.4-1.4V10.6" />
    </Svg>
  );
}

/* Monitor & detect: a sweep across a watched perimeter. Open arcs, so it
   cannot be mistaken for a clock face. */
export function RadarIcon(props) {
  return (
    <Svg {...props}>
      <path d="M20.4 12a8.4 8.4 0 1 1-8.4-8.4" strokeOpacity="0.55" />
      <path d="M16.4 12a4.4 4.4 0 1 1-4.4-4.4" strokeOpacity="0.85" />
      <path d="M12 12l6.2-2.6" />
      <circle cx="19.4" cy="8.6" r="1.4" fill="currentColor" stroke="none" />
    </Svg>
  );
}

/* Monitor & detect: telemetry, a trace that cannot flatline unnoticed. */
export function PulseIcon(props) {
  return (
    <Svg {...props}>
      <path d="M2.6 12.4h4.2L9.4 5.8l3.4 12.4 2.6-5.8h6" />
    </Svg>
  );
}

/* Respond & explain: the shield that comes back checked. */
export function RespondIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 2.9 20 6.3v6.2c0 3.9-3.1 6.6-8 8.6-4.9-2-8-4.7-8-8.6V6.3z" />
      <path d="M8.4 11.7 10.9 14.2l4.7-4.7" />
    </Svg>
  );
}
