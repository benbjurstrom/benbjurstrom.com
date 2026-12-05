import { Link, usePage } from '@inertiajs/react';
import { type ReactNode, useEffect, useState } from 'react';

import { SocialIcon } from '../components/SocialIcons';
import { SOCIAL_LINKS } from '../data/site';

interface SiteLayoutProps {
    children: ReactNode;
    heroBleed?: boolean;
}

const NAV_ITEMS = [
    { label: 'Articles', href: '/articles' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
];

export default function SiteLayout({ children, heroBleed = false }: SiteLayoutProps) {
    const { url } = usePage();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 8 || document.documentElement.scrollTop > 8);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [url]);

    const isActive = (href: string) => {
        if (href === '/') return url === '/';
        return url === href || url.startsWith(`${href}/`);
    };

    const headerElevated = scrolled || mobileOpen || !heroBleed;

    return (
        <div className="flex min-h-screen flex-col bg-canvas text-ink">
            <header
                className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    headerElevated ? 'border-rule bg-canvas/95 backdrop-blur-md' : 'border-transparent bg-transparent'
                }`}
            >
                <div className="mx-auto flex h-16 max-w-[76rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
                    <Link
                        href="/"
                        className="shrink-0 text-[1.125rem] font-bold tracking-[-0.03em] text-ink transition-colors duration-150 hover:text-accent"
                    >
                        Ben Bjurstrom
                    </Link>

                    <nav aria-label="Primary" className="hidden items-center gap-8 sm:flex">
                        {NAV_ITEMS.map((item) => {
                            const active = isActive(item.href);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`relative py-1 text-meta font-medium transition-colors duration-150 ${
                                        active ? 'text-ink' : 'text-muted hover:text-ink'
                                    }`}
                                >
                                    {item.label}
                                    {active && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute inset-x-0 -bottom-[1.2rem] h-[2px] bg-accent"
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    <button
                        type="button"
                        aria-expanded={mobileOpen}
                        aria-label="Toggle navigation menu"
                        onClick={() => setMobileOpen((open) => !open)}
                        className="inline-flex size-10 items-center justify-center rounded-lg text-ink transition-colors duration-150 hover:bg-surface sm:hidden"
                    >
                        {mobileOpen ? (
                            <svg viewBox="0 0 20 20" fill="none" className="size-5" aria-hidden="true">
                                <path
                                    d="M5 5l10 10M15 5 5 15"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                />
                            </svg>
                        ) : (
                            <svg viewBox="0 0 20 20" fill="none" className="size-5" aria-hidden="true">
                                <path
                                    d="M3.5 6.25h13M3.5 13.75h13"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                />
                            </svg>
                        )}
                    </button>
                </div>

                {mobileOpen && (
                    <nav aria-label="Mobile" className="border-t border-rule bg-canvas px-5 py-4 sm:hidden">
                        <ul className="flex flex-col gap-1">
                            {NAV_ITEMS.map((item) => {
                                const active = isActive(item.href);
                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className={`block rounded-lg px-3 py-2.5 text-body font-medium transition-colors duration-150 ${
                                                active ? 'bg-surface text-accent' : 'text-ink hover:bg-surface'
                                            }`}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                )}
            </header>

            <main className={heroBleed ? 'flex-1' : 'flex-1 pt-16'}>{children}</main>

            <footer className="border-t border-rule bg-canvas">
                <div className="mx-auto max-w-[76rem] px-5 py-12 sm:px-8 lg:px-12">
                    <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
                            <Link
                                href="/"
                                className="text-[1.125rem] font-bold tracking-[-0.03em] text-ink transition-colors duration-150 hover:text-accent"
                            >
                                Ben Bjurstrom
                            </Link>
                            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
                                {NAV_ITEMS.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className="text-meta font-medium text-muted transition-colors duration-150 hover:text-ink"
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </nav>
                        </div>

                        <div className="flex items-center gap-5">
                            {SOCIAL_LINKS.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="text-muted transition-colors duration-150 hover:text-ink"
                                >
                                    <SocialIcon name={social.name} className="size-[1.125rem]" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-2 border-t border-rule pt-6 text-meta text-muted sm:flex-row sm:items-center sm:justify-between">
                        <p>Southern California</p>
                        <p className="tabular-nums">&copy; 2026 Ben Bjurstrom. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
