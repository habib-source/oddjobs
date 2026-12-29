import { Head, Link, usePage } from '@inertiajs/react';
import { EmptyJobs } from '@/components/oddjobs/index/empty-jobs';
import { JobCard } from '@/components/oddjobs/index/job-card';
import { JobFilters } from '@/components/oddjobs/index/job-filters';
import { JobPagination } from '@/components/oddjobs/index/job-pagination';
import { GuestLinks } from '@/components/site/guest-links';
import { SiteHeader } from '@/components/site/site-header';
import { buttonVariants } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useCanPost } from '@/hooks/use-can-post';
import { useOddjobFilters } from '@/hooks/use-oddjob-filters';
import { dashboard } from '@/routes';
import type { Category, JobFilters as Filters, PaginatedJobs } from '@/types';

type Props = {
    oddJobs: PaginatedJobs;
    categories: Category[];
    filters: Filters;
};

export default function OddjobsIndex({ oddJobs, categories, filters }: Props) {
    const { auth } = usePage().props;
    const canPost = useCanPost();
    const {
        search,
        setSearch,
        categoryId,
        setCategoryId,
        clear,
        hasActiveFilters,
    } = useOddjobFilters(filters);

    return (
        <>
            <Head title="Odd jobs" />

            <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                <SiteHeader>
                    {auth.user ? (
                        <>
                            <Link
                                href={dashboard()}
                                className={buttonVariants({
                                    variant: 'outline',
                                    size: 'sm',
                                })}
                            >
                                Dashboard
                            </Link>
                            {canPost && (
                                <Link
                                    href="/oddjobs/create"
                                    className={buttonVariants({ size: 'sm' })}
                                >
                                    Post a job
                                </Link>
                            )}
                        </>
                    ) : (
                        <GuestLinks />
                    )}
                </SiteHeader>

                <main className="mx-auto w-full max-w-6xl px-6 py-12">
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                Open odd jobs
                            </h1>
                            <p className="mt-2 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                Every gig on the board. Weirdness not filtered
                                out.
                            </p>
                        </div>
                        {canPost && (
                            <Link
                                href="/oddjobs/create"
                                className={buttonVariants({})}
                            >
                                Post a job
                            </Link>
                        )}
                    </div>

                    <JobFilters
                        categories={categories}
                        search={search}
                        categoryId={categoryId}
                        hasActiveFilters={hasActiveFilters}
                        onSearchChange={setSearch}
                        onCategoryChange={setCategoryId}
                        clear={clear}
                    />

                    <div className="mb-4 flex items-center justify-between text-sm text-[#706f6c] dark:text-[#A1A09A]">
                        <span>
                            {oddJobs.total === 0
                                ? 'No results'
                                : `Showing ${oddJobs.from}–${oddJobs.to} of ${oddJobs.total}`}
                        </span>
                    </div>

                    <Separator className="mb-6" />

                    {oddJobs.data.length === 0 ? (
                        <EmptyJobs
                            hasActiveFilters={hasActiveFilters}
                            onClear={clear}
                        />
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {oddJobs.data.map((job) => (
                                <JobCard key={job.uuid} job={job} />
                            ))}
                        </div>
                    )}

                    {oddJobs.last_page > 1 && (
                        <JobPagination links={oddJobs.links} />
                    )}
                </main>
            </div>
        </>
    );
}
