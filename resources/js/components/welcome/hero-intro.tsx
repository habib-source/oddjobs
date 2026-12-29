import { Link } from '@inertiajs/react';
import { StatsList } from '@/components/welcome/stats-list';
import type { register } from '@/routes';
import type { Stats } from '@/types';

export function HeroIntro({
    stats,
    postHref,
}: {
    stats: Stats;
    postHref: string | ReturnType<typeof register>;
}) {
    return (
        <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#19140035] px-3 py-1 text-xs text-[#706f6c] dark:border-[#3E3E3A] dark:text-[#A1A09A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f53003] dark:bg-[#FF4433]" />
                Now hiring: anyone with a pulse and a wooden sword
            </p>

            <h1 className="text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Odd jobs. Odd people.
                <br />
                <span className="text-[#f53003] dark:text-[#FF4433]">
                    Perfectly normal results.
                </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#706f6c] dark:text-[#A1A09A]">
                Welcome to Gin-chan&apos;s Odd Jobs — the galaxy&apos;s least
                reputable, most reliable job board. Post a gig, pick up a gig,
                and get paid in cash, snacks, or vaguely worded promises.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
                <Link
                    href="/oddjobs"
                    className="inline-flex items-center justify-center rounded-sm border border-black bg-[#1b1b18] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-black dark:border-[#eeeeec] dark:bg-[#eeeeec] dark:text-[#1C1C1A] dark:hover:bg-white"
                >
                    Browse odd jobs
                </Link>
                <Link
                    href={postHref}
                    className="inline-flex items-center justify-center rounded-sm border border-[#19140035] px-6 py-2.5 text-sm font-medium transition hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]"
                >
                    Post a job
                </Link>
            </div>

            <StatsList stats={stats} />
        </div>
    );
}
