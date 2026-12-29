import { Head, Link, usePage, usePoll } from '@inertiajs/react';
import { JobActions } from '@/components/job-actions';
import { ApplicationsCard } from '@/components/oddjobs/show/applications-card';
import { JobDescription } from '@/components/oddjobs/show/job-description';
import { JobHeading } from '@/components/oddjobs/show/job-heading';
import { JobTimeline } from '@/components/oddjobs/show/job-timeline';
import { PayCard } from '@/components/oddjobs/show/pay-card';
import { PersonCard } from '@/components/oddjobs/show/person-card';
import { GuestLinks } from '@/components/site/guest-links';
import { SiteHeader } from '@/components/site/site-header';
import { buttonVariants } from '@/components/ui/button';
import { useJobActions } from '@/hooks/use-job-actions';
import { dashboard } from '@/routes';
import type { JobApplication, JobDetail, MyApplication } from '@/types';

type Props = {
    oddJob: JobDetail;
    applications: JobApplication[];
    myApplication: MyApplication | null;
    isOwner: boolean;
    isWorker: boolean;
    canApply: boolean;
    canCancel: boolean;
};

export default function OddjobShow({
    oddJob,
    applications,
    myApplication,
    isOwner,
    isWorker,
    canApply,
    canCancel,
}: Props) {
    const { auth } = usePage().props;
    const actions = useJobActions(oddJob, myApplication);
    usePoll(15000);

    return (
        <>
            <Head title={oddJob.title} />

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
                            <Link
                                href="/oddjobs"
                                className={buttonVariants({ size: 'sm' })}
                            >
                                All jobs
                            </Link>
                        </>
                    ) : (
                        <GuestLinks />
                    )}
                </SiteHeader>

                <main className="mx-auto w-full max-w-6xl px-6 py-10">
                    <Link
                        href="/oddjobs"
                        className="text-sm text-[#706f6c] hover:text-[#f53003] dark:text-[#A1A09A] dark:hover:text-[#FF4433]"
                    >
                        ← Back to odd jobs
                    </Link>

                    <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
                        <div className="space-y-6">
                            <JobHeading oddJob={oddJob} />
                            <JobDescription description={oddJob.description} />
                            <JobTimeline oddJob={oddJob} />
                            {isOwner && (
                                <ApplicationsCard
                                    applications={applications}
                                    jobOpen={oddJob.status === 'open'}
                                    onAccept={actions.accept}
                                    onReject={actions.reject}
                                />
                            )}
                        </div>

                        <aside className="space-y-4 lg:sticky lg:top-24">
                            {auth.user?.role === 'admin' && (
                                <JobActions
                                    uuid={oddJob.uuid}
                                    open={
                                        !['completed', 'cancelled'].includes(
                                            oddJob.status,
                                        )
                                    }
                                />
                            )}
                            <PayCard
                                oddJob={oddJob}
                                myApplication={myApplication}
                                isOwner={isOwner}
                                isWorker={isWorker}
                                roleCanApply={canApply}
                                canCancel={canCancel}
                                hasApplications={applications.length > 0}
                                actions={actions}
                            />
                            <PersonCard
                                title="Client"
                                subtitle="Kabuki District"
                                person={oddJob.client}
                            />
                            {oddJob.worker && (
                                <PersonCard
                                    title="Assigned to"
                                    subtitle={
                                        isWorker
                                            ? 'That’s you'
                                            : 'Yorozuya staff'
                                    }
                                    person={oddJob.worker}
                                />
                            )}
                        </aside>
                    </div>
                </main>
            </div>
        </>
    );
}
