import { Link, usePoll } from '@inertiajs/react';
import { DashboardSection } from '@/components/dashboard/dashboard-section';
import { JobList } from '@/components/dashboard/job-list';
import type { DashboardApplication, JobRow } from '@/types';

// An application whose job was removed has nothing to show.
const toRows = ({
    uuid,
    status,
    odd_job: job,
}: DashboardApplication): JobRow[] => {
    if (!job) {
        return [];
    }

    const client = job.client ? ` · posted by ${job.client.name}` : '';

    return [{ key: uuid, job, note: `Your application: ${status}${client}` }];
};

export default function MyApplications({
    applications,
}: {
    applications: DashboardApplication[];
}) {
    usePoll(15000);
    const rows = applications.flatMap(toRows);

    return (
        <DashboardSection title="Jobs I applied to" count={rows.length}>
            <JobList
                rows={rows}
                empty={
                    <>
                        You haven’t applied to anything yet.{' '}
                        <Link href="/oddjobs" className="underline">
                            Browse jobs
                        </Link>
                        .
                    </>
                }
            />
        </DashboardSection>
    );
}

MyApplications.layout = {
    breadcrumbs: [
        { title: 'Jobs I applied to', href: '/dashboard/applications' },
    ],
};
