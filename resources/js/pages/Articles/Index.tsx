import { Head, Link } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import { ArrowRightIcon } from '../../components/SocialIcons';
import { ARTICLES, type ArticleTopic } from '../../data/site';
import SiteLayout from '../../layouts/SiteLayout';

type TopicFilter = 'All' | ArticleTopic;

const TOPIC_FILTERS: TopicFilter[] = ['All', 'Laravel', 'AI & Search', 'Creator'];

export default function ArticlesIndex() {
    const [topic, setTopic] = useState<TopicFilter>('All');
    const [query, setQuery] = useState('');

    const filteredArticles = useMemo(() => {
        const normalized = query.trim().toLowerCase();
        return ARTICLES.filter((article) => {
            const matchesTopic = topic === 'All' || article.topic === topic;
            const matchesQuery =
                normalized.length === 0 ||
                article.title.toLowerCase().includes(normalized) ||
                article.excerpt.toLowerCase().includes(normalized);
            return matchesTopic && matchesQuery;
        });
    }, [topic, query]);

    const groupedByYear = useMemo(() => {
        const groups: { year: string; items: typeof ARTICLES }[] = [];
        for (const article of filteredArticles) {
            const existing = groups.find((group) => group.year === article.year);
            if (existing) {
                existing.items.push(article);
            } else {
                groups.push({ year: article.year, items: [article] });
            }
        }
        return groups;
    }, [filteredArticles]);

    return (
        <SiteLayout>
            <Head title="Articles" />

            <section className="pt-12 pb-20 sm:pt-16 sm:pb-28">
                <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
                    <header className="max-w-[44rem]">
                        <h1 className="text-[clamp(2.35rem,4.8vw,3.75rem)] leading-[1.03] font-bold tracking-[-0.035em] text-ink">
                            Articles
                        </h1>
                        <p className="mt-4 max-w-[58ch] text-body text-muted">
                            All of my posts on Laravel, AI tooling, and tech, in chronological order.
                        </p>
                    </header>

                    {/* Connected segmented topic filter + search control */}
                    <div className="mt-10 flex flex-col gap-4 border-y border-rule py-4 sm:flex-row sm:items-center sm:justify-between">
                        <div
                            role="tablist"
                            aria-label="Filter articles by topic"
                            className="inline-flex w-fit max-w-full overflow-x-auto rounded-lg bg-surface p-1"
                        >
                            {TOPIC_FILTERS.map((filter) => {
                                const active = topic === filter;
                                return (
                                    <button
                                        key={filter}
                                        type="button"
                                        role="tab"
                                        aria-selected={active}
                                        onClick={() => setTopic(filter)}
                                        className={`shrink-0 rounded-md px-3.5 py-1.5 text-meta font-medium transition-[background-color,color,box-shadow] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                            active ? 'bg-canvas text-ink shadow-xs' : 'text-muted hover:text-ink'
                                        }`}
                                    >
                                        {filter}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="relative w-full sm:w-72">
                            <label htmlFor="article-search" className="sr-only">
                                Search articles
                            </label>
                            <input
                                id="article-search"
                                type="search"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder="Search articles..."
                                className="w-full rounded-lg border border-rule bg-canvas px-3.5 py-2 text-meta text-ink placeholder:text-muted focus:border-accent focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Year-grouped chronological archive */}
                    {groupedByYear.length === 0 ? (
                        <div className="py-16">
                            <p className="text-body text-muted">
                                No articles match that filter. Try clearing the search or choosing another topic.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-12 space-y-16">
                            {groupedByYear.map((group) => (
                                <section
                                    key={group.year}
                                    aria-labelledby={`year-${group.year}`}
                                    className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8"
                                >
                                    <h2
                                        id={`year-${group.year}`}
                                        className="text-section font-semibold text-ink tabular-nums md:col-span-2"
                                    >
                                        {group.year}
                                    </h2>

                                    <ol className="divide-y divide-rule border-t border-rule md:col-span-10">
                                        {group.items.map((article) => (
                                            <li key={article.slug}>
                                                <Link
                                                    href={`/articles/${article.slug}`}
                                                    className="group grid grid-cols-1 gap-2 py-6 transition-colors duration-150 hover:bg-surface/60 sm:px-3 md:grid-cols-10 md:items-baseline md:gap-6"
                                                >
                                                    <div className="md:col-span-7">
                                                        <h3 className="text-body font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                                                            {article.title}
                                                        </h3>
                                                        <p className="mt-1.5 max-w-[58ch] text-body text-muted">
                                                            {article.excerpt}
                                                        </p>
                                                    </div>

                                                    <div className="mt-1 flex items-center justify-between gap-4 text-meta text-muted tabular-nums md:col-span-3 md:mt-0 md:justify-end">
                                                        <span>{article.date}</span>
                                                        <span>{article.readingTime}</span>
                                                        <ArrowRightIcon className="size-4 shrink-0 text-muted transition-[transform,color] duration-150 group-hover:translate-x-1 group-hover:text-accent" />
                                                    </div>
                                                </Link>
                                            </li>
                                        ))}
                                    </ol>
                                </section>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </SiteLayout>
    );
}
