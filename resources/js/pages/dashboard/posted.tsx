import { Link, usePoll } from '@inertiajs/react';
import { DashboardSection } from '@/components/dashboard/dashboard-section';
import { JobList } from '@/components/dashboard/job-list';
import { buttonVariants } from '@/components/ui/button';
import type { DashboardJob, JobRow } from '@/types';

const toRow = (job: DashboardJob): JobRow => {
    const parts = [`${job.applications_count ?? 0} application(s)`];

    if (job.pending_applications_count) {
        parts.push(`${job.pending_applications_count} pending`);
    }

    if (job.worker) {
        parts.push(`assigned to ${job.worker.name}`);
    }

    return { key: job.uuid, job, note: parts.join(' · ') };
};

export default function PostedJobs({ posted }: { posted: DashboardJob[] }) {
    usePoll(15000);

    return (
        <DashboardSection
            title="Jobs I posted"
            count={posted.length}
            action={
                <Link
                    href="/oddjobs/create"
                    className={buttonVariants({ size: 'sm' })}
                >
                    Post a job
                </Link>
            }
        >
            <JobList
                rows={posted.map(toRow)}
                empty="You haven’t posted a job yet."
            />
        </DashboardSection>
    );
}

PostedJobs.layout = {
    breadcrumbs: [{ title: 'Jobs I posted', href: '/dashboard/posted' }],
};
