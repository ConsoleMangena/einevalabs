import '../css/app.css';

import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

createInertiaApp({
    // Pages pass complete titles (e.g. "Privacy Policy | EINEVA Labs"); pass
    // them through untouched instead of appending the brand a second time.
    title: (title) => (title ? title : 'EINEVA Labs | Technology & Geospatial Company'),
    resolve: (name) =>
        resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
    setup({ el, App, props }) {
        createRoot(el).render(
            <>
                <App {...props} />
                {/* Route-change announcer, filled on every inertia:navigate. */}
                <div id="route-announcer" aria-live="polite" className="sr-only" />
            </>
        );
    },
});

// Focus management for client-side navigation. Inertia drops focus to <body>
// on every visit; move it to the main landmark (tabIndex=-1) so keyboard and
// screen-reader users land on the new page, and announce the new document
// title through the polite live region rendered above.
//
// The initial page load also fires inertia:navigate (detail.type ===
// 'initial'); focus is left alone there — the skip link covers first load.
// preventScroll keeps Inertia's own scroll restoration (preserveScroll and
// history visits) intact while focus still moves.
//
// Inertia applies the new <title> in a passive React effect that can land
// after this event fires, so the title is read on the next tick.
document.addEventListener('inertia:navigate', (event) => {
    if (event.detail && event.detail.type === 'initial') return;

    const main = document.getElementById('main-content');
    if (main) main.focus({ preventScroll: true });

    setTimeout(() => {
        const announcer = document.getElementById('route-announcer');
        if (announcer) announcer.textContent = document.title;
    }, 0);
});
