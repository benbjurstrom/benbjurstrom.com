import { Head } from '@inertiajs/react';

import { ArrowUpRightIcon } from '../components/SocialIcons';
import { PROJECTS } from '../data/site';
import SiteLayout from '../layouts/SiteLayout';

export default function Projects() {
    const products = PROJECTS.filter((project) => project.category === 'product');
    const openSource = PROJECTS.filter((project) => project.category === 'opensource');
    const videoChannels = PROJECTS.filter((project) => project.category === 'video');

    return (
        <SiteLayout>
            <Head title="Projects" />

            <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
                <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
                    <header className="max-w-[46rem]">
                        <h1 className="text-[clamp(2.35rem,4.8vw,3.75rem)] leading-[1.03] font-bold tracking-[-0.035em] text-ink">
                            Projects
                        </h1>
                        <p className="mt-4 max-w-[60ch] text-body text-muted">
                            Web apps, open-source packages, and YouTube channels I&apos;ve built and worked on.
                        </p>
                    </header>

                    {/* Flagship products */}
                    <div className="mt-14">
                        <h2 className="pb-6 text-section font-semibold text-ink">Products</h2>
                        <div className="grid grid-cols-1 gap-6 border-t border-rule pt-8 lg:grid-cols-2">
                            {products.slice(0, 2).map((project) => (
                                <a
                                    key={project.name}
                                    href={project.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex flex-col justify-between rounded-2xl border border-rule bg-surface/65 p-7 transition-[border-color,background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-accent/40 hover:bg-canvas sm:p-9"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-4">
                                            {project.logo && (
                                                <div className="flex size-12 items-center justify-center rounded-xl bg-canvas p-2 ring-1 ring-rule">
                                                    <img
                                                        src={project.logo}
                                                        alt=""
                                                        className="size-full object-contain"
                                                    />
                                                </div>
                                            )}
                                            <ArrowUpRightIcon className="size-5 text-muted transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                                        </div>

                                        <h3 className="mt-6 text-body font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                                            {project.name}
                                        </h3>
                                        <p className="mt-2 max-w-[50ch] text-body text-muted">{project.description}</p>
                                    </div>

                                    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4 text-meta">
                                        <span className="text-muted">{project.meta}</span>
                                        <span className="font-medium text-accent">{project.domain}</span>
                                    </div>
                                </a>
                            ))}
                        </div>

                        {products[2] && (
                            <a
                                href={products[2].href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-rule bg-surface/40 p-7 transition-[border-color,background-color] duration-200 hover:border-accent/40 hover:bg-canvas md:grid-cols-12 md:items-center md:gap-8"
                            >
                                <div className="flex items-center gap-4 md:col-span-3">
                                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-ink text-body font-bold text-white">
                                        {products[2].name.slice(0, 1)}
                                    </div>
                                    <div>
                                        <h3 className="text-body font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                                            {products[2].name}
                                        </h3>
                                        <p className="text-meta text-muted">{products[2].meta}</p>
                                    </div>
                                </div>
                                <p className="max-w-[58ch] text-body text-muted md:col-span-6">
                                    {products[2].description}
                                </p>
                                <div className="flex items-center justify-between gap-2 text-meta font-medium text-accent md:col-span-3 md:justify-end">
                                    <span>{products[2].domain}</span>
                                    <ArrowUpRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </div>
                            </a>
                        )}
                    </div>

                    {/* Open source repositories */}
                    <div className="mt-20">
                        <h2 className="pb-6 text-section font-semibold text-ink">Open source</h2>
                        <ul className="divide-y divide-rule border-y border-rule">
                            {openSource.map((project) => (
                                <li key={project.name}>
                                    <a
                                        href={project.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group grid grid-cols-1 gap-3 py-7 transition-colors duration-150 hover:bg-surface/60 sm:px-3 md:grid-cols-12 md:items-baseline md:gap-8"
                                    >
                                        <div className="md:col-span-3">
                                            <h3 className="text-body font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                                                {project.name}
                                            </h3>
                                            <p className="mt-1 text-meta text-muted">{project.meta}</p>
                                        </div>
                                        <p className="max-w-[58ch] text-body text-muted md:col-span-6">
                                            {project.description}
                                        </p>
                                        <div className="flex items-center justify-between gap-2 text-meta font-medium text-accent md:col-span-3 md:justify-end">
                                            <span className="truncate">{project.domain}</span>
                                            <ArrowUpRightIcon className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                        </div>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Dark ink band for YouTube channels */}
            <section className="bg-ink py-20 text-white sm:py-24">
                <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
                    <h2 className="pb-8 text-section font-semibold text-white">YouTube</h2>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {videoChannels.map((channel) => (
                            <a
                                key={channel.name}
                                href={channel.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex flex-col justify-between rounded-2xl border border-dark-rule bg-dark-surface p-7 transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-dark-accent/60 sm:p-8"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-4">
                                        {channel.logo && (
                                            <img
                                                src={channel.logo}
                                                alt=""
                                                className="size-12 rounded-xl object-cover ring-1 ring-white/10"
                                            />
                                        )}
                                        <span className="text-meta text-dark-muted tabular-nums">{channel.meta}</span>
                                    </div>
                                    <h3 className="mt-6 text-body font-semibold text-white">{channel.name}</h3>
                                    <p className="mt-2 max-w-[50ch] text-body text-dark-muted">{channel.description}</p>
                                </div>

                                <div className="mt-7 flex items-center justify-between border-t border-dark-rule pt-4 text-meta font-medium text-dark-accent transition-colors duration-150 group-hover:text-white">
                                    <span>{channel.domain}</span>
                                    <ArrowUpRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
