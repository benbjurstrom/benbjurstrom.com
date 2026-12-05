import { Link } from '@inertiajs/react';
import type { MDXComponents } from 'mdx/types';
import { type ComponentProps, isValidElement, type ReactNode, useState } from 'react';

import { ArrowUpRightIcon } from './SocialIcons';

export function Callout({ title, children }: { title?: string; children: ReactNode }) {
    return (
        <aside className="rounded-r-xl border-l-2 border-accent bg-surface px-5 py-4 [&>p]:mt-1.5 [&>p:first-child]:mt-0">
            {title && <p className="text-meta font-semibold text-ink">{title}</p>}
            {children}
        </aside>
    );
}

/** A YouTube video that loads its player only once a reader presses play. */
export function YouTube({ id, title }: { id: string; title: string }) {
    const [playing, setPlaying] = useState(false);

    return (
        <div className="relative aspect-video overflow-hidden rounded-xl border border-rule bg-ink">
            {playing ? (
                <iframe
                    src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 size-full"
                />
            ) : (
                <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    className="group absolute inset-0 size-full"
                    aria-label={`Play video: ${title}`}
                >
                    <img
                        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover opacity-85 transition-opacity duration-150 group-hover:opacity-100"
                    />
                    <span className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-accent text-white shadow-lg transition-transform duration-150 group-hover:scale-105">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1 size-7">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </span>
                </button>
            )}
        </div>
    );
}

export function Tweet({ id }: { id: string }) {
    return <ExternalCard href={`https://x.com/i/status/${id}`} label="Post on X" title="View the post on X" />;
}

export function Pdf({ url, title }: { url: string; title: string }) {
    return <ExternalCard href={url} label="PDF" title={title} />;
}

export function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
    return (
        <figure className="py-2">
            <img src={src} alt={alt} loading="lazy" className="w-full rounded-xl border border-rule bg-surface" />
            <figcaption className="mt-2.5 text-meta text-muted">
                {alt}
                {caption && <span className="tabular-nums"> · {caption}</span>}
            </figcaption>
        </figure>
    );
}

function ExternalCard({ href, label, title }: { href: string; label: string; title: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-xl border border-rule px-5 py-4 transition-colors duration-150 hover:border-accent hover:bg-surface/60"
        >
            <span>
                <span className="block text-meta text-muted">{label}</span>
                <span className="block text-body font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                    {title}
                </span>
            </span>
            <ArrowUpRightIcon className="size-4 shrink-0 text-muted transition-colors duration-150 group-hover:text-accent" />
        </a>
    );
}

function Anchor({ href = '', children, ...props }: ComponentProps<'a'>) {
    const className =
        'font-medium text-ink underline decoration-accent/40 underline-offset-4 transition-colors duration-150 hover:decoration-accent';

    if (href.startsWith('/')) {
        return (
            <Link href={href} className={className}>
                {children}
            </Link>
        );
    }

    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>
            {children}
        </a>
    );
}

/** A fenced code block, labelled with the language MDX gives its `code` child. */
function CodeBlock({ children }: ComponentProps<'pre'>) {
    const code = isValidElement<{ className?: string; children?: ReactNode }>(children) ? children.props : null;
    const language = code?.className?.replace('language-', '');

    return (
        <div className="overflow-hidden rounded-xl bg-ink text-white">
            {language && (
                <div className="border-b border-dark-rule px-4 py-2 text-meta text-dark-muted">{language}</div>
            )}
            <pre className="overflow-x-auto p-4 font-mono text-meta leading-[1.65] text-white/92">
                <code>{code?.children ?? children}</code>
            </pre>
        </div>
    );
}

export const mdxComponents: MDXComponents = {
    Callout,
    YouTube,
    Tweet,
    Pdf,
    Figure,
    a: Anchor,
    pre: CodeBlock,
    h2: (props) => <h2 className="scroll-mt-24 pt-6 text-section font-semibold text-ink" {...props} />,
    h3: (props) => <h3 className="scroll-mt-24 pt-4 text-body font-semibold text-ink" {...props} />,
    h4: (props) => <h4 className="scroll-mt-24 text-body font-semibold text-ink" {...props} />,
    p: (props) => <p className="text-body text-ink-secondary" {...props} />,
    strong: (props) => <strong className="font-semibold text-ink" {...props} />,
    ul: (props) => (
        <ul className="list-disc space-y-2.5 pl-5 text-body text-ink-secondary marker:text-accent" {...props} />
    ),
    ol: (props) => (
        <ol className="list-decimal space-y-2.5 pl-5 text-body text-ink-secondary marker:text-muted" {...props} />
    ),
    blockquote: (props) => (
        <blockquote className="border-l-2 border-rule pl-5 text-body text-muted italic [&>p]:text-muted" {...props} />
    ),
    code: (props) => <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.875em] text-ink" {...props} />,
    img: ({ alt, ...props }) => (
        <img alt={alt} loading="lazy" className="w-full rounded-xl border border-rule bg-surface" {...props} />
    ),
    hr: () => <hr className="border-rule" />,
    table: (props) => (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-meta" {...props} />
        </div>
    ),
    th: (props) => <th className="border-b border-rule px-3 py-2 font-semibold text-ink" {...props} />,
    td: (props) => <td className="border-b border-rule px-3 py-2 text-ink-secondary" {...props} />,
};
