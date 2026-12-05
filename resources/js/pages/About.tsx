import { Head } from '@inertiajs/react';

import { ArrowUpRightIcon, SocialIcon } from '../components/SocialIcons';
import { SOCIAL_LINKS } from '../data/site';
import SiteLayout from '../layouts/SiteLayout';

export default function About() {
    return (
        <SiteLayout>
            <Head title="About" />

            <section className="pt-12 pb-20 sm:pt-16 sm:pb-28">
                <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-7">
                            <h1 className="text-[clamp(2.35rem,4.8vw,3.75rem)] leading-[1.04] font-bold tracking-[-0.035em] text-ink">
                                Hey, I&apos;m Ben Bjurstrom.
                            </h1>

                            <div className="mt-8 max-w-[60ch] space-y-6 text-body text-ink-secondary">
                                <p>
                                    I&apos;m a Laravel developer living in Southern California with my wife and our four
                                    kids. When I&apos;m not writing code or chasing after the little ones, you&apos;ll
                                    probably find me catching up on the latest tech trends.
                                </p>
                                <p>
                                    I&apos;m fascinated by how fast AI and machine learning are moving right now. Most
                                    of my recent projects and posts are about putting that stuff to practical use in
                                    Laravel, from vector search in Postgres and SQLite to getting better results out of
                                    AI coding agents.
                                </p>
                                <p>
                                    Side projects are my outlet for learning new things. I built MealPractice to take
                                    the hassle out of meal planning, and I maintain Prezet, an open-source Laravel
                                    package for Markdown-based blogs and docs.
                                </p>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="overflow-hidden rounded-2xl bg-surface ring-1 ring-ink/8">
                                <img
                                    src="/images/benbjurstrom.webp"
                                    alt="Ben Bjurstrom"
                                    width={800}
                                    height={800}
                                    className="aspect-square w-full object-cover"
                                />
                            </div>

                            <div className="mt-8">
                                <h2 className="pb-3 text-section font-semibold text-ink">Links</h2>
                                <ul className="divide-y divide-rule border-y border-rule">
                                    {SOCIAL_LINKS.map((social) => (
                                        <li key={social.name}>
                                            <a
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group flex items-center justify-between gap-4 py-3.5 text-body transition-colors duration-150 hover:text-accent"
                                            >
                                                <span className="flex items-center gap-3 font-medium text-ink transition-colors duration-150 group-hover:text-accent">
                                                    <SocialIcon
                                                        name={social.name}
                                                        className="size-5 text-muted transition-colors duration-150 group-hover:text-accent"
                                                    />
                                                    <span>{social.label}</span>
                                                </span>
                                                <span className="flex items-center gap-1.5 text-meta text-muted">
                                                    <span>{social.handle}</span>
                                                    <ArrowUpRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                                                </span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mt-20 border-t border-rule pt-12">
                        <h2 className="pb-6 text-section font-semibold text-ink">Photos</h2>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                            <figure className="md:col-span-7">
                                <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-surface">
                                    <img
                                        src="/images/home3.webp"
                                        alt="Backyard office shed"
                                        className="size-full object-cover"
                                    />
                                </div>
                                <figcaption className="mt-3 text-meta text-muted">My backyard office shed.</figcaption>
                            </figure>

                            <figure className="md:col-span-5">
                                <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-surface md:aspect-auto md:h-[calc(100%-2.25rem)]">
                                    <img
                                        src="/images/home4.webp"
                                        alt="Black and white family photo booth picture"
                                        className="size-full object-cover object-[50%_20%]"
                                    />
                                </div>
                                <figcaption className="mt-3 text-meta text-muted">Family photo booth.</figcaption>
                            </figure>
                        </div>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
