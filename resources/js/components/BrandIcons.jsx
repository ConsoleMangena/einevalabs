/* EINEVA Labs icon set.

   Drawn in the same language as the official emblem in public/assets/logo:
   45-degree geometry, miter joins, matte black structure, and crimson circuit
   traces ending in open nodes. Inlined at build time — zero external requests. */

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

/* The official uploaded EINEVA Labs geometric emblem. */
export function Mark({ className = 'm-mark' }) {
  return (
    <span className={className} aria-hidden="true">
      <img src="/assets/logo/logo-mark.png" alt="" width="64" height="64" loading="eager" />
    </span>
  );
}

/* Software engineering: angle brackets round a trace with node. */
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

/* Spatial / terrain wireframe: stacked elevation & vector geometry. */
export function RenderIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 2.8 20.4 7.4v9.2L12 21.2 3.6 16.6V7.4z" />
      <path d="M12 12 20.4 7.4M12 12 3.6 7.4M12 12v9.2" strokeOpacity="0.5" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </Svg>
  );
}

/* GIS configuration: spatial grid & parcel layers. */
export function MapGridIcon(props) {
  return (
    <Svg {...props}>
      <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" />
      <path d="M9 4v14M15 6v14" strokeOpacity="0.65" />
      <circle cx="12" cy="11.5" r="1.5" fill="currentColor" stroke="none" />
    </Svg>
  );
}

/* Remote sensing: orbital satellite sweep over earth grid. */
export function SatelliteIcon(props) {
  return (
    <Svg {...props}>
      <path d="M13.5 6.5l4 4-4 4-4-4 4-4z" />
      <path d="M7.5 12.5L4 16l4 4 3.5-3.5" />
      <path d="M16.5 4.5l3-2 2 2-2 3" />
      <path d="M5 6a7 7 0 0 1 6-3" strokeOpacity="0.65" />
      <circle cx="6.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
    </Svg>
  );
}

/* Cybersecurity: shield with keyhole. */
export function ShieldIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 2.9 20 6.3v6.2c0 3.9-3.1 6.6-8 8.6-4.9-2-8-4.7-8-8.6V6.3z" />
      <circle cx="12" cy="10" r="1.9" />
      <path d="M12 11.9v3.8" />
    </Svg>
  );
}

/* Discovery & scoping: surveyor reticle. */
export function ScopeIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 1.8v3.4M12 18.8v3.4M1.8 12h3.4M18.8 12h3.4" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </Svg>
  );
}

/* Build & prototype: two modules joined by a circuit trace. */
export function BuildIcon(props) {
  return (
    <Svg {...props}>
      <rect x="3.4" y="13.4" width="7.2" height="7.2" />
      <rect x="13.4" y="3.4" width="7.2" height="7.2" />
      <path d="M10.6 17h3.4a1.4 1.4 0 0 0 1.4-1.4V10.6" />
    </Svg>
  );
}

/* Remote monitoring: sweep across a watched perimeter. */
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

/* Telemetry & tracking: live signal trace. */
export function PulseIcon(props) {
  return (
    <Svg {...props}>
      <path d="M2.6 12.4h4.2L9.4 5.8l3.4 12.4 2.6-5.8h6" />
    </Svg>
  );
}

/* Hardened / verified operations: checked shield. */
export function RespondIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 2.9 20 6.3v6.2c0 3.9-3.1 6.6-8 8.6-4.9-2-8-4.7-8-8.6V6.3z" />
      <path d="M8.4 11.7 10.9 14.2l4.7-4.7" />
    </Svg>
  );
}
