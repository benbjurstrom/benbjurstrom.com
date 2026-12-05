import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import { ArrowLeftIcon, ArrowRightIcon } from '../../components/SocialIcons';
import { ARTICLES, getArticleBySlug } from '../../data/site';
import SiteLayout from '../../layouts/SiteLayout';

interface ArticleShowProps {
    slug: string;
}

export default function ArticleShow({ slug }: ArticleShowProps) {
    const article = getArticleBySlug(slug);
    const headings = article
        ? article.blocks.filter(
              (block): block is Extract<typeof block, { type: 'heading' }> => block.type === 'heading',
          )
        : [];
    const [activeHeading, setActiveHeading] = useState<string>(headings[0]?.id ?? '');

    useEffect(() => {
        if (headings.length === 0) return;

        setActiveHeading(headings[0].id);

        const elements = headings
            .map((heading) => document.getElementById(heading.id))
            .filter((element): element is HTMLElement => element !== null);

        if (elements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting);
                if (visible?.target.id) {
                    setActiveHeading(visible.target.id);
                }
            },
            { rootMargin: '-96px 0px -65% 0px', threshold: 0 },
        );

        elements.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, [slug]);

    if (!article) {
        return (
            <SiteLayout>
                <Head title="Article not found" />
                <section className="py-24">
                    <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
                        <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.06] font-bold tracking-[-0.035em] text-ink">
                            Article not found
                        </h1>
                        <p className="mt-4 max-w-[54ch] text-body text-muted">
                            That article URL does not exist in this archive. Browse all published posts below.
                        </p>
                        <div className="mt-8">
                            <Link
                                href="/articles"
                                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-body font-medium text-white transition-colors duration-150 hover:bg-accent"
                            >
                                <ArrowLeftIcon className="size-4" />
                                <span>Back to articles</span>
                            </Link>
                        </div>
                    </div>
                </section>
            </SiteLayout>
        );
    }

    const currentIndex = ARTICLES.findIndex((item) => item.slug === article.slug);
    const newerArticle = currentIndex > 0 ? ARTICLES[currentIndex - 1] : undefined;
    const olderArticle =
        currentIndex >= 0 && currentIndex < ARTICLES.length - 1 ? ARTICLES[currentIndex + 1] : undefined;

    return (
        <SiteLayout>
            <Head title={article.title} />

            <article className="pt-12 pb-20 sm:pt-16 sm:pb-28">
                <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
                    <Link
                        href="/articles"
                        className="group inline-flex items-center gap-2 text-meta font-medium text-muted transition-colors duration-150 hover:text-ink"
                    >
                        <ArrowLeftIcon className="size-4 transition-transform duration-150 group-hover:-translate-x-0.5" />
                        <span>All articles</span>
                    </Link>

                    <header className="mt-8 max-w-[54rem] border-b border-rule pb-8">
                        <h1 className="text-[clamp(2.15rem,4.4vw,3.4rem)] leading-[1.06] font-bold tracking-[-0.035em] text-ink">
                            {article.title}
                        </h1>
                        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-meta text-muted tabular-nums">
                            <time>{article.date}</time>
                            <span aria-hidden="true">/</span>
                            <span>{article.readingTime}</span>
                            <span aria-hidden="true">/</span>
                            <span>{article.topic}</span>
                        </div>
                    </header>

                    <div className="mt-10 grid grid-cols-1 gap-12 xl:grid-cols-12">
                        <div className="max-w-[65ch] space-y-6 xl:col-span-8">
                            {article.blocks.map((block, index) => {
                                switch (block.type) {
                                    case 'callout':
                                        return (
                                            <aside
                                                key={index}
                                                className="rounded-r-xl border-l-2 border-accent bg-surface px-5 py-4"
                                            >
                                                <p className="text-meta font-semibold text-ink">{block.title}</p>
                                                <p className="mt-1.5 text-body text-ink-secondary">{block.text}</p>
                                            </aside>
                                        );
                                    case 'heading':
                                        return (
                                            <h2
                                                key={block.id}
                                                id={block.id}
                                                className="scroll-mt-24 pt-6 text-section font-semibold text-ink"
                                            >
                                                {block.text}
                                            </h2>
                                        );
                                    case 'paragraph':
                                        return (
                                            <p key={index} className="text-body text-ink-secondary">
                                                {block.text}
                                            </p>
                                        );
                                    case 'list':
                                        return (
                                            <ul
                                                key={index}
                                                className="list-disc space-y-2.5 pl-5 text-body text-ink-secondary marker:text-accent"
                                            >
                                                {block.items.map((item) => (
                                                    <li key={item}>{item}</li>
                                                ))}
                                            </ul>
                                        );
                                    case 'code':
                                        return (
                                            <div key={index} className="overflow-hidden rounded-xl bg-ink text-white">
                                                <div className="border-b border-dark-rule px-4 py-2 text-meta text-dark-muted">
                                                    {block.language}
                                                </div>
                                                <pre className="overflow-x-auto p-4 font-mono text-meta leading-[1.65] text-white/92">
                                                    <code>{block.code}</code>
                                                </pre>
                                            </div>
                                        );
                                    case 'image':
                                        return (
                                            <figure key={index} className="py-2">
                                                <div className="overflow-hidden rounded-xl border border-rule bg-surface">
                                                    <img
                                                        src={block.src}
                                                        alt={block.alt}
                                                        className="w-full object-cover"
                                                    />
                                                </div>
                                                {block.caption && (
                                                    <figcaption className="mt-2.5 text-meta text-muted">
                                                        {block.caption}
                                                    </figcaption>
                                                )}
                                            </figure>
                                        );
                                }
                            })}
                        </div>

                        {headings.length > 0 && (
                            <aside className="hidden xl:col-span-4 xl:block">
                                <nav aria-label="On this page" className="sticky top-24 border-l border-rule pl-6">
                                    <p className="text-meta font-semibold text-ink">On this page</p>
                                    <ol className="mt-4 space-y-3">
                                        {headings.map((heading) => {
                                            const active = activeHeading === heading.id;
                                            return (
                                                <li key={heading.id}>
                                                    <a
                                                        href={`#${heading.id}`}
                                                        className={`block text-meta transition-colors duration-150 ${
                                                            active
                                                                ? 'font-medium text-accent'
                                                                : 'text-muted hover:text-ink'
                                                        }`}
                                                    >
                                                        {heading.text}
                                                    </a>
                                                </li>
                                            );
                                        })}
                                    </ol>
                                </nav>
                            </aside>
                        )}
                    </div>

                    {/* Next / Previous article navigation */}
                    {(newerArticle || olderArticle) && (
                        <nav
                            aria-label="More articles"
                            className="mt-16 grid grid-cols-1 gap-6 border-t border-rule pt-8 sm:grid-cols-2"
                        >
                            <div>
                                {newerArticle && (
                                    <Link href={`/articles/${newerArticle.slug}`} className="group flex flex-col gap-1">
                                        <span className="inline-flex items-center gap-1.5 text-meta text-muted">
                                            <ArrowLeftIcon className="size-4 transition-transform duration-150 group-hover:-translate-x-0.5" />
                                            <span>Newer article</span>
                                        </span>
                                        <span className="text-body font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                                            {newerArticle.title}
                                        </span>
                                    </Link>
                                )}
                            </div>
                            <div className="sm:text-right">
                                {olderArticle && (
                                    <Link
                                        href={`/articles/${olderArticle.slug}`}
                                        className="group inline-flex flex-col gap-1 sm:items-end"
                                    >
                                        <span className="inline-flex items-center gap-1.5 text-meta text-muted">
                                            <span>Older article</span>
                                            <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                                        </span>
                                        <span className="text-body font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                                            {olderArticle.title}
                                        </span>
                                    </Link>
                                )}
                            </div>
                        </nav>
                    )}
                </div>
            </article>
        </SiteLayout>
    );
}
