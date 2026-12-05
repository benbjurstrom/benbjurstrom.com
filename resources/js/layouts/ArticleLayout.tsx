import { Link, usePage } from '@inertiajs/react';
import { MDXProvider } from '@mdx-js/react';
import { type ReactNode, useEffect, useState } from 'react';

import { mdxComponents } from '../components/MdxComponents';
import { ArrowLeftIcon, ArrowRightIcon } from '../components/SocialIcons';
import type { Article, ArticleHeading } from '../data/site';
import SiteLayout from './SiteLayout';

type ArticleProps = {
    article: Article;
    headings: ArticleHeading[];
    newer: Article | null;
    older: Article | null;
};

/** Wraps each compiled MDX article in `pages/Articles` with its header, table of contents, and neighbors. */
export default function ArticleLayout({ children }: { children: ReactNode }) {
    const { article, headings, newer, older } = usePage<ArticleProps>().props;
    const contents = headings.filter((heading) => heading.depth === 2 || heading.depth === 3);
    const activeHeading = useActiveHeading(contents);

    return (
        <SiteLayout>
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
                            <span>{article.minutes} min read</span>
                            <span aria-hidden="true">/</span>
                            <span>{article.topic}</span>
                        </div>
                    </header>

                    <div className="mt-10 grid grid-cols-1 gap-12 xl:grid-cols-12">
                        <div className="max-w-[65ch] min-w-0 space-y-6 xl:col-span-8">
                            <MDXProvider components={mdxComponents}>{children}</MDXProvider>
                        </div>

                        {contents.length > 0 && (
                            <aside className="hidden xl:col-span-4 xl:block">
                                <nav aria-label="On this page" className="sticky top-24 border-l border-rule pl-6">
                                    <p className="text-meta font-semibold text-ink">On this page</p>
                                    <ol className="mt-4 space-y-3">
                                        {contents.map((heading) => (
                                            <li key={heading.id} className={heading.depth === 3 ? 'pl-4' : undefined}>
                                                <a
                                                    href={`#${heading.id}`}
                                                    className={`block text-meta transition-colors duration-150 ${
                                                        activeHeading === heading.id
                                                            ? 'font-medium text-accent'
                                                            : 'text-muted hover:text-ink'
                                                    }`}
                                                >
                                                    {heading.text}
                                                </a>
                                            </li>
                                        ))}
                                    </ol>
                                </nav>
                            </aside>
                        )}
                    </div>

                    {(newer || older) && (
                        <nav
                            aria-label="More articles"
                            className="mt-16 grid grid-cols-1 gap-6 border-t border-rule pt-8 sm:grid-cols-2"
                        >
                            <div>
                                {newer && (
                                    <Link href={`/articles/${newer.slug}`} className="group flex flex-col gap-1">
                                        <span className="inline-flex items-center gap-1.5 text-meta text-muted">
                                            <ArrowLeftIcon className="size-4 transition-transform duration-150 group-hover:-translate-x-0.5" />
                                            <span>Newer article</span>
                                        </span>
                                        <span className="text-body font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                                            {newer.title}
                                        </span>
                                    </Link>
                                )}
                            </div>
                            <div className="sm:text-right">
                                {older && (
                                    <Link
                                        href={`/articles/${older.slug}`}
                                        className="group inline-flex flex-col gap-1 sm:items-end"
                                    >
                                        <span className="inline-flex items-center gap-1.5 text-meta text-muted">
                                            <span>Older article</span>
                                            <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                                        </span>
                                        <span className="text-body font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                                            {older.title}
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

/** The id of the heading the reader has most recently scrolled past. */
function useActiveHeading(headings: ArticleHeading[]) {
    const [active, setActive] = useState(headings[0]?.id ?? '');
    const ids = headings.map((heading) => heading.id).join(' ');

    useEffect(() => {
        const elements = ids
            .split(' ')
            .map((id) => document.getElementById(id))
            .filter((element): element is HTMLElement => element !== null);

        if (elements.length === 0) return;

        setActive(elements[0].id);

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting);
                if (visible?.target.id) setActive(visible.target.id);
            },
            { rootMargin: '-96px 0px -65% 0px', threshold: 0 },
        );

        elements.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, [ids]);

    return active;
}
