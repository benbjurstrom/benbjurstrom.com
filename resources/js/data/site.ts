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

export type ArticleBlock =
    | { type: 'paragraph'; text: string }
    | { type: 'callout'; title: string; text: string }
    | { type: 'heading'; id: string; text: string }
    | { type: 'list'; items: string[] }
    | { type: 'code'; language: string; code: string }
    | { type: 'image'; src: string; alt: string; caption?: string };

export type ArticleTopic = 'Laravel' | 'AI & Search' | 'Creator';

export type Article = {
    slug: string;
    title: string;
    date: string;
    year: string;
    readingTime: string;
    topic: ArticleTopic;
    excerpt: string;
    blocks: ArticleBlock[];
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

export const ARTICLES: Article[] = [
    {
        slug: 'best-vibecoding-stack',
        title: 'The Best Vibecoding Stack for 2026',
        date: 'Jan 6, 2026',
        year: '2026',
        readingTime: '6 min read',
        topic: 'Laravel',
        excerpt:
            "Your AI is only as good as the decisions it doesn't have to make. Laravel's opinionated defaults make it the ideal framework for building applications with AI assistance.",
        blocks: [
            {
                type: 'callout',
                title: 'TL;DR',
                text: "Laravel's opinionated defaults eliminate the decision fatigue that causes AI coding agents to hallucinate or make poor architectural choices. Combined with Laravel Boost, PHPStan, Inertia.js, and Laravel Cloud, you get a stack where AI can follow a well-defined path instead of guessing at it.",
            },
            {
                type: 'paragraph',
                text: "I've spent the last year vibecoding everything. An Obsidian plugin in pure TypeScript. A macOS application. Multiple internal tools. A full SaaS. And after all of that, I can tell you with confidence: nothing lets you move faster than Laravel.",
            },
            {
                type: 'paragraph',
                text: "Your AI is only as good as the decisions it doesn't have to make. Every time an LLM has to choose between competing patterns, pick a library, or wire together eight external services, that's where things go wrong. Laravel has built-in defaults for almost everything. When you're vibecoding, that's not a limitation. It's a superpower.",
            },
            {
                type: 'heading',
                id: 'laravel-boost',
                text: 'Laravel Boost',
            },
            {
                type: 'paragraph',
                text: "LLMs are generally better at writing modern JavaScript because they've seen more of it in training. Laravel Boost changes the equation by generating project-specific agent instructions based on which packages you actually have installed, plus an MCP server with semantic docs search, your database schema, and browser errors.",
            },
            {
                type: 'heading',
                id: 'strong-types-with-phpstan',
                text: 'Strong types with PHPStan',
            },
            {
                type: 'paragraph',
                text: "Something people who haven't touched PHP in a decade might not realize: PHP has types now. With PHPStan and Larastan, you get TypeScript-level static analysis. Your AI makes mistakes, and PHPStan catches them immediately instead of waiting until runtime.",
            },
            {
                type: 'code',
                language: 'php',
                code: `// App\\Http\\Controllers\\UserController\n\npublic function show(int $id): User\n{\n    return User::find($id); // PHPStan error: returns User|null, not User\n}`,
            },
            {
                type: 'heading',
                id: 'opinionated-defaults',
                text: 'Opinionated defaults',
            },
            {
                type: 'paragraph',
                text: "Database access? Eloquent. Caching? Built in. Migrations, testing, queues, emails, notifications, scheduled tasks, auth? All first-party. When you ask an AI to send an email when a user signs up, it doesn't have to pick a library or invent a folder structure. There's one way to do it.",
            },
            {
                type: 'heading',
                id: 'inertia-and-react',
                text: 'Inertia.js and React',
            },
            {
                type: 'paragraph',
                text: 'You still get the entire React ecosystem, TypeScript, and Tailwind. With Inertia.js, React handles the frontend while Laravel handles everything else. Add Wayfinder to generate TypeScript types from your routes and you get full type safety from database to browser.',
            },
            {
                type: 'image',
                src: '/images/best-vibecoding-stack-1767746069402.webp',
                alt: 'Diagram showing React, Inertia, and Laravel working together',
                caption: 'React on the frontend, Inertia in the middle, Laravel on the backend.',
            },
            {
                type: 'code',
                language: 'typescript',
                code: `import { useForm } from '@inertiajs/react';\nimport { store } from '@/actions/App/Http/Controllers/UserController';\n\nconst form = useForm({\n    name: 'Ben',\n    email: 'ben@example.com',\n});\n\nform.submit(store());`,
            },
            {
                type: 'heading',
                id: 'first-party-deployment',
                text: 'Deployment with Laravel Cloud',
            },
            {
                type: 'paragraph',
                text: 'With Laravel Herd locally and Laravel Cloud in production, your database, Redis, queue workers, websockets, scheduled tasks, and storage all live in one dashboard on one bill. Nothing beats Laravel.',
            },
        ],
    },
    {
        slug: 'ezrag-obsidian-plugin',
        title: "Building a RAG Plugin for Obsidian Notes Using Google's File Store API",
        date: 'Nov 17, 2025',
        year: '2025',
        readingTime: '5 min read',
        topic: 'AI & Search',
        excerpt:
            "I built a RAG plugin for Obsidian using Google's new File Store API and discovered some undocumented quirks along the way.",
        blocks: [
            {
                type: 'paragraph',
                text: "I spent the weekend building EZRag, an Obsidian plugin on top of Google's Gemini API File Search Tool, to give Claude Desktop and my own tools a simple way to semantically search my Obsidian vaults without a bunch of fiddling.",
            },
            {
                type: 'heading',
                id: 'how-file-store-works',
                text: 'How the File Store API works',
            },
            {
                type: 'paragraph',
                text: 'The basic flow is simple: create a File Search store, upload your Markdown files along with metadata like the vault path and content hash, and query the store directly during generation.',
            },
            {
                type: 'code',
                language: 'typescript',
                code: `const client = new GoogleGenerativeAI(apiKey);\n\n// Sync changed vault files using SHA-256 metadata hashes\nawait uploadToFileSearchStore(storeId, {\n    path: note.path,\n    hash: sha256(note.contents),\n    body: note.contents,\n});`,
            },
            {
                type: 'heading',
                id: 'quirks-and-takeaways',
                text: 'Quirks along the way',
            },
            {
                type: 'list',
                items: [
                    'Keep a local hash manifest so unchanged notes are skipped when syncing.',
                    'Attach frontmatter and folder paths as metadata so search results keep their vault context.',
                    'Delete old file entries before re-uploading renamed notes so you do not end up with duplicates.',
                ],
            },
            {
                type: 'paragraph',
                text: 'Even with a few rough edges in the early SDK, managed file search cuts out almost all of the infrastructure work for personal RAG setups.',
            },
        ],
    },
    {
        slug: 'passwordless-authentication',
        title: 'The Perfect Passwordless Authentication Stack for Laravel',
        date: 'Nov 11, 2025',
        year: '2025',
        readingTime: '7 min read',
        topic: 'Laravel',
        excerpt:
            "After analyzing data from 2.5 million sign-ins, I've built what I believe is the optimal passwordless authentication stack for Laravel applications.",
        blocks: [
            {
                type: 'callout',
                title: 'TL;DR',
                text: 'Social login dominates at 65% user preference. I combine Laravel Socialite, OTPz, Plink, and Passkeys for a passwordless auth setup that covers every use case.',
            },
            {
                type: 'paragraph',
                text: "I've been implementing auth systems for years, and I'm done with passwords. People reuse them, forget them, and pick weak ones that get leaked. Sign-in data from 2.5 million logins backs this up: when given the choice, users overwhelmingly pick social login.",
            },
            {
                type: 'heading',
                id: 'layered-sign-in-options',
                text: 'Covering every sign-in path',
            },
            {
                type: 'list',
                items: [
                    'Primary path: Google and Apple OAuth through Laravel Socialite.',
                    'Email fallback: One-time email codes (OTPz) and signed magic links (Plink) for people who prefer email.',
                    'Return visits: Optional Passkeys for quick biometric sign-in.',
                ],
            },
            {
                type: 'heading',
                id: 'keeping-it-simple',
                text: 'Standard Laravel sessions underneath',
            },
            {
                type: 'paragraph',
                text: 'Once a user is verified, everything else is just normal Laravel session auth. No custom JWT refresh logic, no third-party auth billing, and straightforward rate limiting on every endpoint.',
            },
        ],
    },
    {
        slug: 'php-markdown-chunker',
        title: 'Intelligent Document Chunking for PHP',
        date: 'Nov 5, 2025',
        year: '2025',
        readingTime: '5 min read',
        topic: 'AI & Search',
        excerpt:
            'A native PHP solution for intelligent Markdown chunking that preserves document structure and semantic meaning.',
        blocks: [
            {
                type: 'paragraph',
                text: "I've been working on an open-source Laravel app for chatting with documents using local LLMs, which meant I needed a real chunking strategy. Python has tons of options for this, but PHP didn't have much, so I built Markdown Object instead of spinning up a separate Python service.",
            },
            {
                type: 'heading',
                id: 'heading-breadcrumbs',
                text: 'Keeping context with heading breadcrumbs',
            },
            {
                type: 'paragraph',
                text: 'Markdown Object parses a file into a hierarchical object model, groups sections to fit your token budget, and prepends heading breadcrumbs to each chunk so embeddings keep their context.',
            },
            {
                type: 'code',
                language: 'php',
                code: `$chunks = MarkdownObject::fromString($markdown)\n    ->chunk(maxTokens: 450, includeBreadcrumbs: true);`,
            },
            {
                type: 'paragraph',
                text: 'Running it natively in PHP keeps document ingestion right inside normal Laravel queues.',
            },
        ],
    },
    {
        slug: 'sqlite-vec-php',
        title: 'Custom PHP Binaries with sqlite-vec SQLite Extension',
        date: 'Jun 25, 2025',
        year: '2025',
        readingTime: '6 min read',
        topic: 'AI & Search',
        excerpt:
            'How to compile the sqlite-vec SQLite extension directly into your PHP binary using static-php-cli for vector similarity search capabilities.',
        blocks: [
            {
                type: 'paragraph',
                text: "I recently needed vector similarity search in a PHP app backed by SQLite. sqlite-vec does exactly that, but most PHP builds compile SQLite straight into the binary and disable PDO's loadExtension() for security reasons.",
            },
            {
                type: 'heading',
                id: 'compiling-into-php',
                text: 'Compiling sqlite-vec into PHP',
            },
            {
                type: 'paragraph',
                text: 'Using static-php-cli, you can compile sqlite-vec directly into a custom PHP binary so vector tables and KNN queries work out of the box on every SQLite connection.',
            },
            {
                type: 'code',
                language: 'sql',
                code: `SELECT rowid, distance\nFROM vec_documents\nWHERE embedding MATCH :query_vector\nORDER BY distance\nLIMIT 5;`,
            },
            {
                type: 'paragraph',
                text: 'You end up with a single portable binary that gives small Laravel apps vector search with zero external vector database.',
            },
        ],
    },
    {
        slug: 'pgvector-for-laravel-scout',
        title: 'Simple Vector Similarity Search For Laravel',
        date: 'Nov 17, 2024',
        year: '2024',
        readingTime: '7 min read',
        topic: 'AI & Search',
        excerpt:
            'What if you wanted to search your data by a concept. Not a keyword. But rather something more abstract, like a category? How would you accomplish that?',
        blocks: [
            {
                type: 'callout',
                title: 'TL;DR',
                text: 'I wrote a Pgvector driver for Laravel Scout that makes it simple to search and maintain vector embeddings using standard Scout model observers.',
            },
            {
                type: 'paragraph',
                text: 'Keyword search finds records with the word "pancakes." Concept search lets you query for "breakfast food" and pull back waffles, eggs, and oatmeal automatically using vector distance.',
            },
            {
                type: 'heading',
                id: 'why-laravel-scout',
                text: 'Why Laravel Scout fits pgvector',
            },
            {
                type: 'paragraph',
                text: 'Laravel Scout already handles tracking model creates, updates, and deletes and queueing background re-indexing. Pairing Scout with PostgreSQL pgvector keeps your regular rows and vector embeddings in the same database.',
            },
            {
                type: 'code',
                language: 'php',
                code: `$reviews = Review::search('hearty breakfast foods')\n    ->take(10)\n    ->get();`,
            },
        ],
    },
    {
        slug: 'prezet',
        title: 'Prezet: A Markdown Content Management Package for Laravel',
        date: 'Aug 9, 2024',
        year: '2024',
        readingTime: '5 min read',
        topic: 'Laravel',
        excerpt:
            'Markdown-driven content management offers a compelling alternative to traditional database-driven CMS platforms and I wanted to bring that to the Laravel ecosystem.',
        blocks: [
            {
                type: 'paragraph',
                text: 'Database-backed CMS platforms trap your writing in web editors and make tracking edits harder than it needs to be. Markdown files live in Git, open in Obsidian or any editor you like, and deploy alongside your code.',
            },
            {
                type: 'heading',
                id: 'how-prezet-works',
                text: 'Fast indexing with SQLite',
            },
            {
                type: 'paragraph',
                text: 'Prezet parses your Markdown frontmatter into a lightweight SQLite index during deployment so category pages, tags, sitemaps, OG images, and search stay fast without giving up flat-file writing.',
            },
        ],
    },
    {
        slug: 'laravel-vapor-50mb-limit',
        title: 'Laravel Vapor and the AWS Lambda 50MB Limit',
        date: 'May 20, 2023',
        year: '2023',
        readingTime: '5 min read',
        topic: 'Laravel',
        excerpt: 'Strategies for optimizing your Laravel Vapor application to fit within the AWS Lambda 50MB limit.',
        blocks: [
            {
                type: 'paragraph',
                text: "If you've hit the 50MB zipped Lambda limit on Laravel Vapor, switching to a Docker runtime works, but it adds complexity you might not need. Most apps can get back under 50MB with a few quick cleanups.",
            },
            {
                type: 'heading',
                id: 'four-practical-optimizations',
                text: 'Four ways to trim your deployment size',
            },
            {
                type: 'list',
                items: [
                    'Exclude tests, docs, and source maps in your Vapor ignore list.',
                    'Check vendor package sizes to catch unexpectedly huge transitive dependencies.',
                    'Serve media and compiled frontend bundles strictly from S3 and CloudFront.',
                    'Move heavy PDF or media processing to a separate queue worker.',
                ],
            },
        ],
    },
    {
        slug: 'youtube-remonetized',
        title: 'It Worked! Google remonetized my YouTube channel',
        date: 'Sep 2, 2021',
        year: '2021',
        readingTime: '4 min read',
        topic: 'Creator',
        excerpt:
            'Google re-enabled my AdSense account exactly 30 days after I sent a demand letter for breach of contract.',
        blocks: [
            {
                type: 'paragraph',
                text: 'On July 15, 2021, Google mistakenly closed the AdSense account tied to my YouTube channels and denied my appeal a few hours later in the middle of the night. On August 2, I sent Google a demand letter for breach of contract giving them 30 days to reinstate the account.',
            },
            {
                type: 'heading',
                id: 'reinstated-on-day-thirty',
                text: 'Account re-enabled',
            },
            {
                type: 'paragraph',
                text: 'On September 1, exactly 30 days from the date of my letter, Google re-enabled my AdSense account. They never sent an email acknowledging the letter or admitting the mistake. I only found out because the monetization icons started showing up again in YouTube Studio.',
            },
        ],
    },
    {
        slug: 'demand-letter',
        title: 'I sent Google a demand letter for breach of contract',
        date: 'Aug 2, 2021',
        year: '2021',
        readingTime: '4 min read',
        topic: 'Creator',
        excerpt:
            "It's been two weeks since my YouTube channel was wrongfully demonetized. Despite my best efforts I haven't been able to reach anyone who can fix Google's mistake.",
        blocks: [
            {
                type: 'paragraph',
                text: 'Two weeks after Google closed my AdSense account for supposedly being related to some other banned account, every support path still pointed back to the single automated appeal they denied five hours later.',
            },
            {
                type: 'paragraph',
                text: 'I sent a formal demand letter under the AdSense Terms of Service and posted the full timeline so other creators running into the same automated ban could see what worked.',
            },
        ],
    },
    {
        slug: 'youtube-demonetized',
        title: 'YouTube Demonetized: Google mistakenly believes AdSense related to other account',
        date: 'Jul 19, 2021',
        year: '2021',
        readingTime: '5 min read',
        topic: 'Creator',
        excerpt:
            'My WebConcepts YouTube channel was demonetized last week after Google mistakenly linked my AdSense with some other disabled account.',
        blocks: [
            {
                type: 'paragraph',
                text: "My WebConcepts YouTube channel with over 100k subscribers was permanently demonetized after its AdSense account was closed for allegedly being related to another account. I'd been using the exact same AdSense account for 6 years.",
            },
            {
                type: 'paragraph',
                text: "Google didn't share any evidence and denied my appeal in the middle of the night, so I documented every email and screenshot here.",
            },
        ],
    },
    {
        slug: 'purge-email',
        title: 'Delete old email automatically using Google Apps Script',
        date: 'Apr 30, 2020',
        year: '2020',
        readingTime: '4 min read',
        topic: 'Creator',
        excerpt:
            "For the last six months I've had my Gmail account configured to automatically delete unarchived mail after 7 days that hasn't been starred or marked as important. And it's been wonderful!",
        blocks: [
            {
                type: 'paragraph',
                text: 'I have under 150 emails in my inbox and I spend zero time organizing them. A tiny scheduled Google Apps Script automatically trashes any unarchived, unstarred email older than 7 days.',
            },
            {
                type: 'code',
                language: 'javascript',
                code: `function purgeOldInbox() {\n  const threads = GmailApp.search('in:inbox -is:starred older_than:7d');\n  threads.forEach((thread) => thread.moveToTrash());\n}`,
            },
            {
                type: 'paragraph',
                text: 'If an email matters, I archive or star it. Everything else clears itself out.',
            },
        ],
    },
];

export function getArticleBySlug(slug: string): Article | undefined {
    return ARTICLES.find((article) => article.slug === slug);
}
