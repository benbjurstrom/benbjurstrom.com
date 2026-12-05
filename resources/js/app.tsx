import '../css/app.css';
import { createInertiaApp, http, router } from '@inertiajs/react';

import ArticleLayout from './layouts/ArticleLayout';

// The edge caches by URL alone, so Inertia's page data gets its own URL beside the HTML page. Keying it
// by asset version means a visitor on an old build misses the cache and gets the server's reload...
http.onRequest((config) => {
    if (!config.headers?.['X-Inertia']) {
        return config;
    }

    const version = config.headers['X-Inertia-Version'];
    const url = new URL(config.url, window.location.origin);
    url.searchParams.set('_inertia', typeof version === 'string' ? version : '');

    return { ...config, url: url.href };
});

void createInertiaApp({
    pages: {
        path: './pages',
        extension: ['.tsx', '.jsx', '.mdx'],
    },
    layout: (name) => (name.startsWith('Articles/') && name !== 'Articles/Index' ? ArticleLayout : null),
    serverHead: true,
    progress: {
        color: '#c2410c',
    },
});

if (import.meta.env.DEV && typeof document !== 'undefined') {
    document.addEventListener('laravel:restarted', (event) => {
        event.preventDefault();
        router.reload();
    });
}
