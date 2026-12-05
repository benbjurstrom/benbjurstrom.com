import { Head, Link } from '@inertiajs/react';

import { ArrowLeftIcon } from '../components/SocialIcons';
import SiteLayout from '../layouts/SiteLayout';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <SiteLayout>
            <Head title={`${error.status}`} />
            <section className="py-24 sm:py-32">
                <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
                    <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.04em] text-ink tabular-nums">
                        {error.status}
                    </h1>
                    <p className="mt-4 max-w-[50ch] text-body text-muted">{error.message}</p>
                    <div className="mt-8">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-body font-medium text-white transition-colors duration-150 hover:bg-accent"
                        >
                            <ArrowLeftIcon className="size-4" />
                            <span>Return home</span>
                        </Link>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
