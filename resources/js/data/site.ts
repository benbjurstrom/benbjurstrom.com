export type SocialLink = {
    name: 'X' | 'Threads' | 'GitHub' | 'LinkedIn' | 'YouTube';
    label: string;
    handle: string;
    href: string;
};

export type StudioPhoto = {
    id: string;
    src: string;
    alt: string;
    caption: string;
    location: string;
    spanClass: string;
    objectPosition?: string;
};

export type ArticleTopic = 'Laravel' | 'AI & Search' | 'Creator';

/** An article as the server summarizes it from its MDX front matter. */
export type Article = {
    slug: string;
    title: string;
    excerpt: string;
    topic: ArticleTopic;
    date: string;
    year: number;
    minutes: number;
};

export type ArticleHeading = {
    depth: number;
    text: string;
    id: string;
};

export type Project = {
    name: string;
    tagline: string;
    description: string;
    meta: string;
    href: string;
    domain: string;
    logo?: string;
    category: 'product' | 'opensource' | 'video';
};

export type UsesCategory = {
    id: string;
    name: string;
    items: {
        name: string;
        description: string;
        href: string;
        domain: string;
    }[];
};

export const SOCIAL_LINKS: SocialLink[] = [
    {
        name: 'X',
        label: 'Follow on X',
        handle: '@benbjurstrom',
        href: 'https://x.com/benbjurstrom',
    },
    {
        name: 'GitHub',
        label: 'Follow on GitHub',
        handle: 'github.com/benbjurstrom',
        href: 'https://github.com/benbjurstrom',
    },
    {
        name: 'YouTube',
        label: 'Watch on YouTube',
        handle: 'youtube.com/c/webconcepts',
        href: 'https://www.youtube.com/c/webconcepts',
    },
    {
        name: 'Threads',
        label: 'Follow on Threads',
        handle: '@benbjurstrom',
        href: 'https://www.threads.net/@benbjurstrom',
    },
    {
        name: 'LinkedIn',
        label: 'Connect on LinkedIn',
        handle: 'in/benbjurstrom',
        href: 'https://www.linkedin.com/in/benbjurstrom',
    },
];

export const STUDIO_PHOTOS: StudioPhoto[] = [
    {
        id: 'office',
        src: '/images/home3.webp',
        alt: 'Backyard office shed under a clear blue sky',
        caption: 'My backyard office shed.',
        location: 'Backyard',
        spanClass: 'lg:col-span-3',
        objectPosition: 'object-center',
    },
    {
        id: 'cooking',
        src: '/images/home5.webp',
        alt: 'Chicken fajitas, peppers, cilantro, and avocado on a cutting board',
        caption: 'Weeknight chicken fajitas.',
        location: 'Kitchen',
        spanClass: 'lg:col-span-2',
        objectPosition: 'object-center',
    },
    {
        id: 'family-sun',
        src: '/images/home1.webp',
        alt: 'Ben smiling outdoors in the sun with his youngest daughter',
        caption: 'Hanging out in the sun with my youngest.',
        location: 'Southern California',
        spanClass: 'lg:col-span-3',
        objectPosition: 'object-[50%_28%]',
    },
    {
        id: 'lakers',
        src: '/images/home6.webp',
        alt: 'Ben and his two sons wearing Lakers jerseys at a game',
        caption: 'Lakers game with the boys.',
        location: 'Los Angeles',
        spanClass: 'lg:col-span-2',
        objectPosition: 'object-[50%_35%]',
    },
    {
        id: 'photobooth',
        src: '/images/home4.webp',
        alt: 'Black and white family photo booth picture with sunglasses and props',
        caption: 'Family photo booth.',
        location: 'Party squad',
        spanClass: 'lg:col-span-2',
        objectPosition: 'object-[50%_20%]',
    },
];

export const PROJECTS: Project[] = [
    {
        name: 'MealPractice',
        tagline: 'AI powered meal planning',
        description:
            "A web app that generates meal plans, recipes, and grocery lists so you don't have to figure out what to cook every night.",
        meta: 'Laravel, Livewire, Alpine.js, Tailwind CSS',
        href: 'https://mealpractice.com',
        domain: 'mealpractice.com',
        logo: '/images/mealpractice.svg',
        category: 'product',
    },
    {
        name: 'Prezet',
        tagline: 'Markdown blogging for Laravel',
        description:
            'An open-source Laravel package for running a blog or docs site straight out of Markdown files, backed by a fast SQLite index.',
        meta: 'Laravel, PHP, Tailwind CSS, SQLite',
        href: 'https://prezet.com',
        domain: 'prezet.com',
        logo: '/images/prezet.svg',
        category: 'product',
    },
    {
        name: 'Cutword',
        tagline: 'Native macOS app',
        description: 'A native macOS app I built for my own video and editing workflow.',
        meta: 'Swift, macOS',
        href: 'https://cutword.com',
        domain: 'cutword.com',
        category: 'product',
    },
    {
        name: 'Markdown Object',
        tagline: 'Markdown chunking for PHP',
        description:
            'Parses Markdown into an object tree and splits it into heading-aware chunks for embeddings and RAG without spinning up Python.',
        meta: 'PHP, CommonMark, Vector Search',
        href: 'https://github.com/benbjurstrom/markdown-object',
        domain: 'github.com/benbjurstrom/markdown-object',
        category: 'opensource',
    },
    {
        name: 'Pgvector Scout',
        tagline: 'Pgvector driver for Laravel Scout',
        description:
            'A PostgreSQL pgvector driver for Laravel Scout that keeps vector embeddings in sync using standard model observers.',
        meta: 'Laravel, PostgreSQL, pgvector',
        href: 'https://github.com/benbjurstrom/pgvector-scout',
        domain: 'github.com/benbjurstrom/pgvector-scout',
        category: 'opensource',
    },
    {
        name: 'EZRag',
        tagline: 'Obsidian plugin for Gemini File Search',
        description:
            "An Obsidian plugin that syncs your Markdown vault to Google's Gemini File Search API so you can run semantic search across your notes.",
        meta: 'TypeScript, Obsidian API, Gemini API',
        href: 'https://github.com/benbjurstrom/ezrag',
        domain: 'github.com/benbjurstrom/ezrag',
        category: 'opensource',
    },
    {
        name: 'WebConcepts YouTube',
        tagline: 'Videos covering core web development concepts',
        description:
            'Short explainer videos on HTTP, REST APIs, OAuth, and backend fundamentals. Over 109k subscribers.',
        meta: '109k subscribers',
        href: 'https://www.youtube.com/c/webconcepts',
        domain: 'youtube.com/c/webconcepts',
        logo: '/images/webconcepts.webp',
        category: 'video',
    },
    {
        name: 'Personal YouTube Channel',
        tagline: 'Cameras, tech, and whatever else catches my interest',
        description: 'Videos about cameras, tech, side projects, and whatever else catches my interest.',
        meta: '4.8k subscribers',
        href: 'https://www.youtube.com/c/benbjurstrom',
        domain: 'youtube.com/c/benbjurstrom',
        logo: '/images/favicon.svg',
        category: 'video',
    },
];

export const USES_CATEGORIES: UsesCategory[] = [
    {
        id: 'workstation',
        name: 'Workstation',
        items: [
            {
                name: '14" MacBook Pro, M1 Max, 64GB RAM (2021)',
                description:
                    "This is the best computer I've ever owned. It's fast, has great battery life, and is super portable. I'm not sure what else I could ask for in a laptop.",
                href: 'https://www.apple.com/macbook-pro',
                domain: 'apple.com/macbook-pro',
            },
            {
                name: 'Apple Studio Display (5K, 27")',
                description:
                    "I use two of these as my main monitors. They're super sharp and the built-in webcam is great for video calls.",
                href: 'https://www.apple.com/studio-display/',
                domain: 'apple.com/studio-display',
            },
            {
                name: 'Keychron Wired V1 Knob',
                description:
                    "I've tried a lot of mechanical keyboards and this is the one I keep coming back to. The knob is great for controlling volume.",
                href: 'https://amzn.to/3AmzGLt',
                domain: 'amzn.to/3AmzGLt',
            },
            {
                name: 'Logitech MX Master 3S',
                description:
                    "The S stands for Silent and it's a game changer. I can't believe how much quieter this is than the previous version.",
                href: 'https://amzn.to/4dg1wra',
                domain: 'amzn.to/4dg1wra',
            },
        ],
    },
    {
        id: 'development-tools',
        name: 'Development tools',
        items: [
            {
                name: 'PhpStorm w/ Laravel Idea',
                description:
                    'My go-to IDE for PHP development. Great support for Laravel and tons of features that make life easier.',
                href: 'https://www.jetbrains.com/phpstorm/laravel',
                domain: 'jetbrains.com/phpstorm',
            },
            {
                name: 'Tower',
                description: 'I use Tower for all of my Git needs. Great UI and makes it easy to manage repositories.',
                href: 'https://www.git-tower.com/',
                domain: 'git-tower.com',
            },
            {
                name: 'TablePlus',
                description:
                    "I've tried a lot of database clients and this is the one I keep coming back to. It's fast, has a great UI, and supports every database I use.",
                href: 'https://tableplus.com/',
                domain: 'tableplus.com',
            },
        ],
    },
    {
        id: 'stack-and-workflow',
        name: 'Stack',
        items: [
            {
                name: 'Laravel, Inertia, React, and Tailwind CSS',
                description:
                    'My default stack for web apps. Laravel handles the backend and React handles the UI without maintaining a separate API.',
                href: 'https://inertiajs.com/',
                domain: 'inertiajs.com',
            },
            {
                name: 'Laravel Herd and Laravel Cloud',
                description:
                    'Herd handles local PHP without messing with Docker, and Laravel Cloud runs the app, database, cache, and queues in one place.',
                href: 'https://cloud.laravel.com/',
                domain: 'cloud.laravel.com',
            },
            {
                name: 'Obsidian',
                description: 'Where I keep my notes and draft articles in plain Markdown files.',
                href: 'https://obsidian.md/',
                domain: 'obsidian.md',
            },
        ],
    },
];
