import { Link } from '@inertiajs/react';
import { useState } from 'react';

import { ArrowRightIcon, ArrowUpRightIcon } from '../components/SocialIcons';
import { type Article, PROJECTS, STUDIO_PHOTOS, USES_CATEGORIES } from '../data/site';
import SiteLayout from '../layouts/SiteLayout';

type WorkbenchTab = 'software' | 'opensource' | 'hardware';

const WORKBENCH_TABS: { id: WorkbenchTab; label: string }[] = [
    { id: 'software', label: 'Software' },
    { id: 'opensource', label: 'Open source' },
    { id: 'hardware', label: 'Hardware' },
];

interface HomeProps {
    articles: Article[];
    articleCount: number;
}

export default function Home({ articles, articleCount }: HomeProps) {
    const [activePhotoId, setActivePhotoId] = useState<string>(STUDIO_PHOTOS[0].id);
    const [workbenchTab, setWorkbenchTab] = useState<WorkbenchTab>('software');

    const activePhoto = STUDIO_PHOTOS.find((photo) => photo.id === activePhotoId) ?? STUDIO_PHOTOS[0];
    const flagshipProducts = PROJECTS.filter((project) => project.category === 'product').slice(0, 2);
    const secondaryShowcase = PROJECTS.filter((project) =>
        ['WebConcepts YouTube', 'EZRag', 'Pgvector Scout'].includes(project.name),
    );

    const workbenchItems =
        workbenchTab === 'software'
            ? (USES_CATEGORIES.find((cat) => cat.id === 'development-tools')?.items ?? [])
            : workbenchTab === 'hardware'
              ? (USES_CATEGORIES.find((cat) => cat.id === 'workstation')?.items ?? [])
              : PROJECTS.filter((project) => project.category === 'opensource').map((project) => ({
                    name: project.name,
                    description: project.description,
                    href: project.href,
                    domain: project.domain,
                }));

    return (
        <SiteLayout heroBleed>
            {/* Opening hero bleeding seamlessly to y = 0 behind borderless header */}
            <section className="bg-gradient-to-b from-surface via-canvas to-canvas pt-24 pb-16 sm:pt-32 sm:pb-20">
                <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
                    <div className="max-w-[66rem]">
                        <h1 className="animate-reveal text-[clamp(2.6rem,6.3vw,5.4rem)] leading-[0.97] font-bold tracking-[-0.04em] text-ink">
                            Laravel
                            <span className="mx-[0.16em] inline-block align-[-0.1em]">
                                <img
                                    src="/images/benbjurstrom.webp"
                                    alt="Ben Bjurstrom"
                                    width={120}
                                    height={120}
                                    className="size-[0.82em] rounded-[0.22em] object-cover ring-1 ring-ink/12 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-rotate-2 hover:scale-105"
                                />
                            </span>
                            developer building apps, packages, and videos.
                        </h1>

                        <div className="animate-reveal-delay-1 mt-7 flex flex-col gap-6 sm:mt-9 sm:flex-row sm:items-end sm:justify-between">
                            <p className="max-w-[48ch] text-body text-muted">
                                Hi, I&apos;m Ben Bjurstrom. Dad of four in Southern California and creator of
                                MealPractice and Prezet.
                            </p>

                            <Link
                                href="/articles"
                                className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full bg-ink px-6 py-3 text-body font-medium text-white transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent"
                            >
                                <span>Read my articles</span>
                                <ArrowRightIcon className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5" />
                            </Link>
                        </div>
                    </div>

                    {/* Wide photo strip visible in the opening viewport */}
                    <div className="animate-reveal-delay-2 mt-12 sm:mt-16">
                        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 py-1 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-12 lg:gap-4 lg:overflow-visible lg:py-0">
                            {STUDIO_PHOTOS.map((photo) => {
                                const isSelected = photo.id === activePhoto.id;
                                return (
                                    <button
                                        key={photo.id}
                                        type="button"
                                        onMouseEnter={() => setActivePhotoId(photo.id)}
                                        onFocus={() => setActivePhotoId(photo.id)}
                                        onClick={() => setActivePhotoId(photo.id)}
                                        aria-pressed={isSelected}
                                        className={`group relative flex h-52 w-[72vw] shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-surface text-left transition-opacity duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:h-60 sm:w-64 lg:h-64 lg:w-auto ${photo.spanClass} ${
                                            isSelected ? 'opacity-100' : 'opacity-85 hover:opacity-100'
                                        }`}
                                    >
                                        <img
                                            src={photo.src}
                                            alt={photo.alt}
                                            className={`size-full object-cover ${photo.objectPosition ?? 'object-center'} transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]`}
                                        />
                                        <span
                                            aria-hidden="true"
                                            className={`absolute inset-x-0 bottom-0 h-[3px] transition-opacity duration-200 ${
                                                isSelected ? 'bg-accent opacity-100' : 'bg-accent opacity-0'
                                            }`}
                                        />
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-4 flex flex-col gap-1 border-t border-rule pt-3 text-meta text-muted sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-ink-secondary">{activePhoto.caption}</p>
                            <p className="shrink-0 text-muted">{activePhoto.location}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Recent Articles */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
                    <div className="flex flex-wrap items-baseline justify-between gap-4 pb-8">
                        <h2 className="text-section font-semibold text-ink">Recent articles</h2>
                        <Link
                            href="/articles"
                            className="group inline-flex items-center gap-1.5 text-meta font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
                        >
                            <span>All {articleCount} articles</span>
                            <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </Link>
                    </div>

                    <ol className="divide-y divide-rule border-y border-rule">
                        {articles.map((article) => (
                            <li key={article.slug}>
                                <Link
                                    href={`/articles/${article.slug}`}
                                    className="group grid grid-cols-1 gap-3 py-7 transition-colors duration-150 hover:bg-surface/60 sm:px-3 md:grid-cols-12 md:items-baseline md:gap-8"
                                >
                                    <time className="text-meta text-muted tabular-nums md:col-span-2">
                                        {article.date}
                                    </time>
                                    <div className="md:col-span-8">
                                        <h3 className="text-body font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                                            {article.title}
                                        </h3>
                                        <p className="mt-1.5 max-w-[60ch] text-body text-muted">{article.excerpt}</p>
                                    </div>
                                    <div className="flex items-center justify-between gap-3 text-meta text-muted tabular-nums md:col-span-2 md:justify-end">
                                        <span>{article.minutes} min read</span>
                                        <ArrowRightIcon className="size-4 text-muted transition-[transform,color] duration-150 group-hover:translate-x-1 group-hover:text-accent" />
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Full-bleed dark carbon ink band for projects */}
            <section className="bg-ink py-20 text-white sm:py-28">
                <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
                    <div className="flex flex-wrap items-baseline justify-between gap-4 pb-10">
                        <h2 className="text-section font-semibold text-white">Projects</h2>
                        <Link
                            href="/projects"
                            className="group inline-flex items-center gap-1.5 text-meta font-medium text-dark-accent transition-colors duration-150 hover:text-white"
                        >
                            <span>All projects</span>
                            <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        {flagshipProducts.map((project) => (
                            <a
                                key={project.name}
                                href={project.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex flex-col justify-between rounded-2xl border border-dark-rule bg-dark-surface p-7 transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-dark-accent/60 sm:p-9"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-4">
                                        {project.logo && (
                                            <div className="flex size-12 items-center justify-center rounded-xl bg-white/95 p-2">
                                                <img src={project.logo} alt="" className="size-full object-contain" />
                                            </div>
                                        )}
                                        <ArrowUpRightIcon className="size-5 text-dark-muted transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                                    </div>

                                    <h3 className="mt-7 text-body font-semibold text-white">{project.name}</h3>
                                    <p className="mt-2 max-w-[48ch] text-body text-dark-muted">{project.description}</p>
                                </div>

                                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-dark-rule pt-4 text-meta">
                                    <span className="text-dark-muted">{project.meta}</span>
                                    <span className="font-medium text-dark-accent transition-colors duration-150 group-hover:text-white">
                                        {project.domain}
                                    </span>
                                </div>
                            </a>
                        ))}
                    </div>

                    <ul className="mt-10 divide-y divide-dark-rule border-t border-dark-rule">
                        {secondaryShowcase.map((project) => (
                            <li key={project.name}>
                                <a
                                    href={project.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group grid grid-cols-1 gap-2 py-6 transition-colors duration-150 md:grid-cols-12 md:items-baseline md:gap-8"
                                >
                                    <h3 className="text-body font-semibold text-white transition-colors duration-150 group-hover:text-dark-accent md:col-span-3">
                                        {project.name}
                                    </h3>
                                    <p className="text-body text-dark-muted md:col-span-6">{project.tagline}</p>
                                    <div className="flex items-center justify-between gap-3 text-meta text-dark-muted md:col-span-3 md:justify-end">
                                        <span className="tabular-nums">{project.meta}</span>
                                        <ArrowUpRightIcon className="size-4 shrink-0 text-dark-muted transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                                    </div>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Interactive tools switcher on cool surface */}
            <section className="bg-surface py-20 sm:py-24">
                <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
                    <div className="flex flex-col gap-5 pb-10 sm:flex-row sm:items-center sm:justify-between">
                        <h2 className="text-section font-semibold text-ink">Tools I use</h2>

                        <div
                            role="tablist"
                            aria-label="Tool categories"
                            className="inline-flex w-fit rounded-lg bg-surface-strong p-1"
                        >
                            {WORKBENCH_TABS.map((tab) => {
                                const selected = workbenchTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={selected}
                                        onClick={() => setWorkbenchTab(tab.id)}
                                        className={`rounded-md px-3.5 py-1.5 text-meta font-medium transition-[background-color,color,box-shadow] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                            selected ? 'bg-canvas text-ink shadow-xs' : 'text-muted hover:text-ink'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div
                        role="tabpanel"
                        className="grid grid-cols-1 gap-x-12 gap-y-8 border-t border-rule pt-8 md:grid-cols-2"
                    >
                        {workbenchItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex flex-col gap-1.5 border-b border-rule pb-7"
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <h3 className="text-body font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                                        {item.name}
                                    </h3>
                                    <ArrowUpRightIcon className="size-4 shrink-0 text-muted transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                                </div>
                                <p className="max-w-[54ch] text-body text-muted">{item.description}</p>
                                <span className="mt-1 text-meta text-muted">{item.domain}</span>
                            </a>
                        ))}
                    </div>

                    <div className="mt-8 flex items-center justify-between">
                        <Link
                            href={workbenchTab === 'opensource' ? '/projects' : '/uses'}
                            className="group inline-flex items-center gap-1.5 text-meta font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
                        >
                            <span>
                                {workbenchTab === 'opensource' ? 'See all open-source repos' : 'See everything I use'}
                            </span>
                            <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </Link>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
