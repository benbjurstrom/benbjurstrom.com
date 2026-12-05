import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/react';

import ArticleLayout from './layouts/ArticleLayout';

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
