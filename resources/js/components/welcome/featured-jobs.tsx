import { Link } from '@inertiajs/react';
import { FeaturedJobCard } from '@/components/welcome/featured-job-card';
import type { FeaturedJob } from '@/types';

export function FeaturedJobs({ jobs }: { jobs: FeaturedJob[] }) {
    return (
        <section className="border-y border-[#e3e3e0] bg-white/60 py-16 dark:border-[#3E3E3A] dark:bg-[#111110]/60">
            <div className="mx-auto w-full max-w-6xl px-6">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-semibold tracking-tight">
                            Fresh off the noticeboard
                        </h2>
                        <p className="mt-1 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                            Hand-picked by Gin-san. Literally — he tore them off
                            a wall.
                        </p>
                    </div>
                    <Link
                        href="/oddjobs"
                        className="text-sm font-medium text-[#f53003] underline underline-offset-4 dark:text-[#FF4433]"
                    >
                        See all jobs
                    </Link>
                </div>

                {jobs.length === 0 ? (
                    <p className="rounded-lg border border-dashed border-[#19140035] p-8 text-center text-sm text-[#706f6c] dark:border-[#3E3E3A] dark:text-[#A1A09A]">
                        No open odd jobs yet. Be the first to post one.
                    </p>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                        {jobs.map((job) => (
                            <FeaturedJobCard key={job.uuid} job={job} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
