import '../css/app.css';

import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { ThemeProvider } from 'next-themes';

createInertiaApp({
    title: (title) => (title ? `${title} - EINEVA Labs` : 'EINEVA Labs | Software Engineering, Immersive CGI & Cybersecurity'),
    resolve: (name) =>
        resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
    setup({ el, App, props }) {
        createRoot(el).render(
            <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
                <App {...props} />
            </ThemeProvider>
        );
    },
});
