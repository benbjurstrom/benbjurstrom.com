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
