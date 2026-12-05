import { Head } from '@inertiajs/react';

import { ArrowUpRightIcon } from '../components/SocialIcons';
import { USES_CATEGORIES } from '../data/site';
import SiteLayout from '../layouts/SiteLayout';

export default function Uses() {
    return (
        <SiteLayout>
            <Head title="Uses" />

            <section className="pt-12 pb-20 sm:pt-16 sm:pb-28">
                <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
                        <header className="lg:col-span-7">
                            <h1 className="text-[clamp(2.35rem,4.8vw,3.75rem)] leading-[1.03] font-bold tracking-[-0.035em] text-ink">
                                Uses
                            </h1>
                            <p className="mt-4 max-w-[58ch] text-body text-muted">
                                The hardware, software, and dev tools I use day to day.
                            </p>
                        </header>

                        <figure className="lg:col-span-5">
                            <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-surface ring-1 ring-ink/8">
                                <img
                                    src="/images/home3.webp"
                                    alt="Backyard office shed"
                                    className="size-full object-cover"
                                />
                            </div>
                        </figure>
                    </div>

                    <div className="mt-16 space-y-20">
                        {USES_CATEGORIES.map((category) => (
                            <section
                                key={category.id}
                                aria-labelledby={category.id}
                                className="grid grid-cols-1 gap-8 border-t border-rule pt-10 md:grid-cols-12"
                            >
                                <h2 id={category.id} className="text-section font-semibold text-ink md:col-span-4">
                                    {category.name}
                                </h2>

                                <ul className="divide-y divide-rule md:col-span-8">
                                    {category.items.map((item) => (
                                        <li key={item.name} className="py-6 first:pt-0">
                                            <a
                                                href={item.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group block"
                                            >
                                                <div className="flex items-baseline justify-between gap-4">
                                                    <h3 className="text-body font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                                                        {item.name}
                                                    </h3>
                                                    <span className="inline-flex shrink-0 items-center gap-1 text-meta text-muted transition-colors duration-150 group-hover:text-accent">
                                                        <span className="hidden sm:inline">{item.domain}</span>
                                                        <ArrowUpRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                                    </span>
                                                </div>
                                                <p className="mt-2 max-w-[60ch] text-body text-muted">
                                                    {item.description}
                                                </p>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
