import { Link } from '@inertiajs/react';
import type { FeaturedJob } from '@/types';

export function FeaturedJobCard({ job }: { job: FeaturedJob }) {
    return (
        <article className="flex flex-col gap-3 rounded-lg border border-[#19140035] bg-[#FDFDFC] p-6 transition hover:border-[#f53003] dark:border-[#3E3E3A] dark:bg-[#161615] dark:hover:border-[#FF4433]">
            <div className="flex items-start justify-between gap-4">
                <h3 className="text-base leading-snug font-semibold">
                    <Link href={job.url} className="hover:underline">
                        {job.title}
                    </Link>
                </h3>
                {job.tag && (
                    <span className="shrink-0 rounded-full border border-[#19140035] px-2.5 py-0.5 text-[11px] tracking-wide text-[#706f6c] uppercase dark:border-[#3E3E3A] dark:text-[#A1A09A]">
                        {job.tag}
                    </span>
                )}
            </div>
            <p className="text-sm leading-6 text-[#706f6c] dark:text-[#A1A09A]">
                {job.desc}
            </p>
            <div className="mt-auto flex items-center justify-between border-t border-[#e3e3e0] pt-3 text-sm dark:border-[#3E3E3A]">
                <span className="text-[#706f6c] dark:text-[#A1A09A]">
                    {job.client}
                </span>
                <span className="font-semibold text-[#f53003] dark:text-[#FF4433]">
                    ¥{job.pay.toLocaleString()}
                </span>
            </div>
        </article>
    );
}
