/* HeroField — the live WebGL field behind the home hero.
 *
 * A calm technical drawing, in the same language as the house mark: thin ink
 * traces between slowly drifting nodes, a handful of brand-red nodes, one very
 * slow turn, and a parallax that only exists where a pointer can hover. No
 * postprocessing, no bloom, no loaders, no textures but a four-pixel dot mask.
 *
 * Everything here is opt-in and revocable:
 *   - reduced motion, a narrow viewport, or no WebGL -> no renderer at all and
 *     the flat hero glyphs stay exactly as they are;
 *   - three.js is pulled in with a dynamic import after idle, so it never
 *     lands in the app chunk;
 *   - the loop stops when the hero leaves the viewport or the tab hides;
 *   - unmounting disposes geometry, materials, texture, renderer and context,
 *     removes the canvas and every listener.
 *
 * The canvas is decoration: pointer-events are off (hero3d.css), it is
 * absolutely positioned inside the hero, and it never contributes layout.
 */

import { useEffect, useRef } from 'react';

/* styles.css palette, repeated numerically because WebGL cannot read CSS vars
   here without a per-frame getComputedStyle. Paper, ink, brand red. */
const PAPER = 0xfbfbf8;
const INK = 0x07070b;
const RED = 0xff5a5f;

const NODE_COUNT = 150;
const RED_COUNT = 7;
const MAX_SEGMENTS = 420;
const MAX_DEGREE = 3;

const FOV = 42; // vertical field of view, degrees
const FIELD_H = 0.36; // half-height of the field, world units
const FILL = 0.84; // share of the hero box the field spans, so it never clips
const DPR_CAP = 1.5;
const TURN = 0.045; // radians per second — a full turn in about 140s
const LINK_RATIO = 0.34; // link radius as a fraction of the field half-width
const PARALLAX = 0.024; // world units at a full pointer excursion
const REBUILD_EVERY = 4; // frames between link rebuilds

/* Small deterministic PRNG, so the composition is the same on every load
   instead of a different random constellation each visit. */
function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Build the whole scene. Returns { dispose } or null when WebGL is unavailable.
 * Throws are handled by the caller, which falls back to the flat glyphs.
 */
function createField(THREE, mount, hero, hoverMq) {
  /* ---- renderer -------------------------------------------------------- */
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.tabIndex = -1;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false, // 1px lines: MSAA costs fill rate and buys nothing
      stencil: false,
      depth: true,
      powerPreference: 'default',
    });
  } catch (err) {
    return null; // no context: keep the glyphs
  }
  if (!renderer || !renderer.getContext()) {
    if (renderer) renderer.dispose();
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_CAP));
  renderer.setClearAlpha(0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 40);
  const field = new THREE.Group();
  scene.add(field);
  mount.appendChild(canvas);

  /* ---- nodes ----------------------------------------------------------- */
  // Normalised space: xz radius <= 1, |y| <= 1. The group's scale below maps
  // that onto the hero, so nothing here ever needs a pixel guess.
  const positions = new Float32Array(NODE_COUNT * 3);
  const velocities = new Float32Array(NODE_COUNT * 3);
  const inkIndex = [];
  const redIndex = [];
  const random = seeded(0x51ee7a);

  for (let i = 0; i < NODE_COUNT; i += 1) {
    const ix = i * 3;
    const a = random() * Math.PI * 2;
    const r = 0.34 + 0.66 * Math.sqrt(random()); // fills the disc, no axis clump
    positions[ix] = Math.cos(a) * r;
    positions[ix + 1] = random() * 2 - 1;
    positions[ix + 2] = Math.sin(a) * r;

    const speed = 0.012 + 0.018 * random(); // slow drift, ~1 minute to cross
    velocities[ix] = (random() * 2 - 1) * speed;
    velocities[ix + 1] = (random() * 2 - 1) * speed * 0.6;
    velocities[ix + 2] = (random() * 2 - 1) * speed;

    // 7 red nodes, evenly spread through the field.
    const isRed = i % Math.floor(NODE_COUNT / RED_COUNT) === 3;
    if (isRed) redIndex.push(i);
    else inkIndex.push(i);
  }
  // Guard against a rounding slip: keep exactly RED_COUNT reds.
  while (redIndex.length > RED_COUNT) inkIndex.push(redIndex.pop());

  /* ---- dot mask -------------------------------------------------------- */
  // A soft round sprite, drawn in a 64px canvas: no network, disposed below.
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = 64;
  maskCanvas.height = 64;
  const maskCtx = maskCanvas.getContext('2d');
  if (maskCtx) {
    const gradient = maskCtx.createRadialGradient(32, 32, 0, 32, 32, 31);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.55, 'rgba(255,255,255,0.9)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    maskCtx.fillStyle = gradient;
    maskCtx.fillRect(0, 0, 64, 64);
  }
  const dot = new THREE.CanvasTexture(maskCanvas);
  dot.colorSpace = THREE.NoColorSpace; // it is a mask, not colour
  dot.minFilter = THREE.LinearFilter;
  dot.magFilter = THREE.LinearFilter;
  dot.generateMipmaps = false;

  /* ---- points ---------------------------------------------------------- */
  const inkPositions = new Float32Array(inkIndex.length * 3);
  const redPositions = new Float32Array(redIndex.length * 3);

  const inkGeo = new THREE.BufferGeometry();
  inkGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(inkPositions, 3).setUsage(THREE.DynamicDrawUsage),
  );
  const redGeo = new THREE.BufferGeometry();
  redGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(redPositions, 3).setUsage(THREE.DynamicDrawUsage),
  );

  const inkMaterial = new THREE.PointsMaterial({
    color: INK,
    size: 0.01,
    sizeAttenuation: true,
    map: dot,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const redMaterial = new THREE.PointsMaterial({
    color: RED,
    size: 0.016,
    sizeAttenuation: true,
    map: dot,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });

  const inkPoints = new THREE.Points(inkGeo, inkMaterial);
  const redPoints = new THREE.Points(redGeo, redMaterial);
  inkPoints.frustumCulled = false;
  redPoints.frustumCulled = false;
  inkPoints.renderOrder = 1;
  redPoints.renderOrder = 2;

  /* ---- traces ---------------------------------------------------------- */
  const linePositions = new Float32Array(MAX_SEGMENTS * 6);
  const lineColors = new Float32Array(MAX_SEGMENTS * 6);
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage),
  );
  lineGeo.setAttribute(
    'color',
    new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage),
  );
  lineGeo.setDrawRange(0, 0);

  const lineMaterial = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
  });
  const lines = new THREE.LineSegments(lineGeo, lineMaterial);
  lines.frustumCulled = false;
  lines.renderOrder = 0;

  field.add(lines, inkPoints, redPoints);

  /* ---- framing --------------------------------------------------------- */
  // Paper and ink in the renderer's working space, so a segment can fade
  // toward the page as it nears the link radius or leaves the camera.
  const paper = new THREE.Color(PAPER);
  const ink = new THREE.Color(INK);
  const depth = new Float32Array(NODE_COUNT);
  const degree = new Uint8Array(NODE_COUNT);

  const TAN = Math.tan((FOV * Math.PI) / 360);
  let dist = 2;
  let halfWidth = FIELD_H;
  let linkR = FIELD_H * 0.5;
  let link2 = linkR * linkR;

  /* ---- state ----------------------------------------------------------- */
  let disposed = false;
  let raf = 0;
  let last = 0;
  let theta = 0;
  let frames = 0;
  let visible = true; // hero on screen
  let docVisible = !document.hidden;
  let pointerX = null; // raw clientX waiting to be mapped
  let pointerY = null;
  let targetX = 0; // -0.5..0.5 across the hero
  let targetY = 0;
  let parallaxX = 0;
  let parallaxY = 0;

  function resize() {
    const w = mount.clientWidth || hero.clientWidth;
    const h = mount.clientHeight || hero.clientHeight;
    if (!w || !h) return;

    const aspect = w / h;
    // The field is a cylinder in normalised space: uniform in xz (so a turn
    // never changes its silhouette) and FIELD_H tall in y.
    halfWidth = FIELD_H * aspect * 0.95;

    // Distance at which the nearest rim of the cylinder projects to FILL of
    // the hero, across and down. A pinhole camera sees a circle of radius r at
    // z = 0 subtending asin(r / d), so invert that instead of guessing.
    const kV = FILL * TAN;
    const kH = FILL * TAN * aspect;
    const distV = FIELD_H / Math.sin(Math.atan(kV));
    const distH = halfWidth / Math.sin(Math.atan(kH));
    dist = Math.max(distV, distH);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_CAP));
    renderer.setSize(w, h, false);

    camera.aspect = aspect;
    camera.position.set(0, 0, dist);
    camera.updateProjectionMatrix();

    field.scale.set(halfWidth, FIELD_H, halfWidth);

    // Link radius follows the field width, so the trace count stays even
    // whether the hero is 900px or 2500px wide.
    linkR = halfWidth * LINK_RATIO;
    link2 = linkR * linkR;

    // World units per device-independent pixel at the field's centre, so the
    // dots keep a constant apparent size at any viewport.
    const worldPerPx = (2 * dist * TAN) / h;
    inkMaterial.size = worldPerPx * 6;
    redMaterial.size = worldPerPx * 9;
  }

  function rebuild() {
    const sin = Math.sin(theta);
    const cos = Math.cos(theta);
    for (let i = 0; i < NODE_COUNT; i += 1) {
      const ix = i * 3;
      const x = positions[ix] * halfWidth;
      const z = positions[ix + 2] * halfWidth;
      depth[i] = -x * sin + z * cos; // where the node sits along the view axis
    }

    degree.fill(0);
    let seg = 0;

    for (let i = 0; i < NODE_COUNT && seg < MAX_SEGMENTS; i += 1) {
      if (degree[i] >= MAX_DEGREE) continue;
      const ix = i * 3;
      const xi = positions[ix] * halfWidth;
      const yi = positions[ix + 1] * FIELD_H;
      const zi = positions[ix + 2] * halfWidth;

      for (let j = i + 1; j < NODE_COUNT && seg < MAX_SEGMENTS; j += 1) {
        if (degree[j] >= MAX_DEGREE) continue;
        const jx = j * 3;
        const dx = xi - positions[jx] * halfWidth;
        const dy = yi - positions[jx + 1] * FIELD_H;
        const dz = zi - positions[jx + 2] * halfWidth;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > link2) continue;

        // Fade by how near the link radius the pair is (so traces appear and
        // dissolve instead of popping) and by depth (so the field reads in 3D).
        const edge = 1 - Math.sqrt(d2) / linkR;
        const near = 0.5 + (depth[i] + depth[j]) / (4 * halfWidth);
        const shade = Math.min(1, edge * 1.9) * (0.2 + 0.8 * near);

        const o = seg * 6;
        linePositions[o] = positions[ix];
        linePositions[o + 1] = positions[ix + 1];
        linePositions[o + 2] = positions[ix + 2];
        linePositions[o + 3] = positions[jx];
        linePositions[o + 4] = positions[jx + 1];
        linePositions[o + 5] = positions[jx + 2];

        for (let k = 0; k < 6; k += 3) {
          lineColors[o + k] = paper.r + (ink.r - paper.r) * shade;
          lineColors[o + k + 1] = paper.g + (ink.g - paper.g) * shade;
          lineColors[o + k + 2] = paper.b + (ink.b - paper.b) * shade;
        }

        seg += 1;
        degree[i] += 1;
        degree[j] += 1;
        if (degree[i] >= MAX_DEGREE) break;
      }
    }

    lineGeo.setDrawRange(0, seg * 2);
    lineGeo.attributes.position.needsUpdate = true;
    lineGeo.attributes.color.needsUpdate = true;
  }

  function step(dt) {
    theta += dt * TURN;
    field.rotation.y = theta;

    // Drift, reflected off the cylinder wall so nothing wanders out of frame.
    for (let i = 0; i < NODE_COUNT; i += 1) {
      const ix = i * 3;
      let x = positions[ix] + velocities[ix] * dt;
      let y = positions[ix + 1] + velocities[ix + 1] * dt;
      let z = positions[ix + 2] + velocities[ix + 2] * dt;

      const r = Math.sqrt(x * x + z * z);
      if (r > 1) {
        const s = 1 / r;
        x *= s;
        z *= s;
        velocities[ix] *= -1;
        velocities[ix + 2] *= -1;
      }
      if (y > 1) {
        y = 1;
        velocities[ix + 1] *= -1;
      } else if (y < -1) {
        y = -1;
        velocities[ix + 1] *= -1;
      }

      positions[ix] = x;
      positions[ix + 1] = y;
      positions[ix + 2] = z;
    }
  }

  function publishPoints() {
    for (let k = 0; k < inkIndex.length; k += 1) {
      const n = inkIndex[k] * 3;
      const o = k * 3;
      inkPositions[o] = positions[n];
      inkPositions[o + 1] = positions[n + 1];
      inkPositions[o + 2] = positions[n + 2];
    }
    for (let k = 0; k < redIndex.length; k += 1) {
      const n = redIndex[k] * 3;
      const o = k * 3;
      redPositions[o] = positions[n];
      redPositions[o + 1] = positions[n + 1];
      redPositions[o + 2] = positions[n + 2];
    }
    inkGeo.attributes.position.needsUpdate = true;
    redGeo.attributes.position.needsUpdate = true;
  }

  /* ---- loop ------------------------------------------------------------ */
  function queue() {
    if (raf || disposed || !visible || !docVisible) return;
    last = performance.now();
    raf = window.requestAnimationFrame(tick);
  }

  function halt() {
    if (raf) {
      window.cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function tick(now) {
    raf = 0;
    if (disposed || !visible || !docVisible) return;

    const dt = Math.min((now - last) / 1000, 0.05); // no jump after a pause
    last = now;

    // Pointer target, mapped once per frame instead of per event: one layout
    // read per frame, none in the event handler.
    if (pointerX !== null) {
      const rect = hero.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0 && hoverMq.matches) {
        targetX = (pointerX - rect.left) / rect.width - 0.5;
        targetY = (pointerY - rect.top) / rect.height - 0.5;
      } else {
        targetX = 0;
        targetY = 0;
      }
      pointerX = null;
      pointerY = null;
    }

    const ease = 1 - Math.exp(-dt * 5); // frame-rate independent lerp
    parallaxX += (targetX - parallaxX) * ease;
    parallaxY += (targetY - parallaxY) * ease;
    const span = 2 * dist * TAN; // visible world height at the field's centre
    field.position.x = parallaxX * PARALLAX * span;
    field.position.y = -parallaxY * PARALLAX * 0.7 * span;
    field.rotation.x = parallaxY * 0.04; // a hair of tilt, nothing more

    step(dt);
    publishPoints();
    if (frames % REBUILD_EVERY === 0) rebuild();
    frames += 1;

    renderer.render(scene, camera);
    raf = window.requestAnimationFrame(tick);
  }

  /* ---- input ----------------------------------------------------------- */
  function onPointerMove(event) {
    if (!hoverMq.matches) return; // touch and pen: no parallax
    pointerX = event.clientX;
    pointerY = event.clientY;
  }

  function onPointerLeave() {
    pointerX = null;
    pointerY = null;
    targetX = 0;
    targetY = 0;
  }

  function onVisibilityChange() {
    docVisible = !document.hidden;
    if (docVisible) queue();
    else halt();
  }

  function onWindowResize() {
    resize();
  }

  function onContextLost(event) {
    event.preventDefault();
    halt();
    // The field is gone; give the flat glyphs back rather than an empty box.
    mount.classList.remove('m-hero3d--ready');
    hero.classList.remove('m-hero3d-on');
  }

  /* ---- wiring ---------------------------------------------------------- */
  let observer = null;
  let resizeObserver = null;

  if (typeof window.IntersectionObserver === 'function') {
    observer = new window.IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible) queue();
        else halt();
      },
      { threshold: 0, rootMargin: '160px 0px' },
    );
    observer.observe(hero);
  }

  if (typeof window.ResizeObserver === 'function') {
    resizeObserver = new window.ResizeObserver(() => resize());
    resizeObserver.observe(hero); // the hero's real height, no pixel guesses
  }

  hero.addEventListener('pointermove', onPointerMove, { passive: true });
  hero.addEventListener('pointerleave', onPointerLeave, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('resize', onWindowResize);
  canvas.addEventListener('webglcontextlost', onContextLost, false);

  resize();
  publishPoints();
  rebuild();
  renderer.render(scene, camera); // one frame before the loop starts
  mount.classList.add('m-hero3d--ready');
  hero.classList.add('m-hero3d-on');
  queue();

  /* ---- teardown -------------------------------------------------------- */
  function dispose() {
    if (disposed) return;
    disposed = true;
    halt();

    if (observer) observer.disconnect();
    if (resizeObserver) resizeObserver.disconnect();

    hero.removeEventListener('pointermove', onPointerMove);
    hero.removeEventListener('pointerleave', onPointerLeave);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('resize', onWindowResize);
    canvas.removeEventListener('webglcontextlost', onContextLost);

    field.remove(lines, inkPoints, redPoints);
    lineGeo.dispose();
    lineMaterial.dispose();
    inkGeo.dispose();
    inkMaterial.dispose();
    redGeo.dispose();
    redMaterial.dispose();
    dot.dispose();
    scene.clear();

    renderer.dispose();
    if (typeof renderer.forceContextLoss === 'function') renderer.forceContextLoss();
    if (canvas.parentNode) canvas.parentNode.removeChild(canvas);

    mount.classList.remove('m-hero3d--ready');
    hero.classList.remove('m-hero3d-on');
  }

  return { dispose };
}

export default function HeroField() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || typeof window === 'undefined') return undefined;

    const hero = mount.closest('.m-hero');
    if (!hero) return undefined;

    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wideMq = window.matchMedia('(min-width: 901px)');
    const hoverMq = window.matchMedia('(hover: hover)');

    let unmounted = false;
    let session = null;
    let idle = 0;

    const allowed = () => wideMq.matches && !reduceMq.matches;

    function clearIdle() {
      if (!idle) return;
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      idle = 0;
    }

    async function boot() {
      idle = 0;
      if (unmounted || session || !allowed()) return;

      let THREE;
      try {
        THREE = await import('three'); // its own chunk, never the app bundle
      } catch (err) {
        return; // chunk failed: the glyphs stay
      }
      if (unmounted || session || !allowed()) return;

      try {
        session = createField(THREE, mount, hero, hoverMq);
      } catch (err) {
        session = null;
      }
    }

    function schedule() {
      if (idle || unmounted || session || !allowed()) return;
      // Let the headline and the LCP paint before three.js arrives.
      if (typeof window.requestIdleCallback === 'function') {
        idle = window.requestIdleCallback(boot, { timeout: 1500 });
      } else {
        idle = window.setTimeout(boot, 200);
      }
    }

    function stop() {
      clearIdle();
      if (session) {
        session.dispose();
        session = null;
      }
      mount.classList.remove('m-hero3d--ready');
      hero.classList.remove('m-hero3d-on');
    }

    function onPreferenceChange() {
      if (allowed()) schedule();
      else stop();
    }

    reduceMq.addEventListener('change', onPreferenceChange);
    wideMq.addEventListener('change', onPreferenceChange);

    schedule();

    return () => {
      unmounted = true;
      reduceMq.removeEventListener('change', onPreferenceChange);
      wideMq.removeEventListener('change', onPreferenceChange);
      stop();
    };
  }, []);

  return <div className="m-hero3d" ref={mountRef} aria-hidden="true" />;
}
