import { usePoll } from '@inertiajs/react';
import { DashboardSection } from '@/components/dashboard/dashboard-section';
import { JobList } from '@/components/dashboard/job-list';
import type { DashboardJob, JobRow } from '@/types';

const toRow = (job: DashboardJob): JobRow => ({
    key: job.uuid,
    job,
    note: job.client ? `For ${job.client.name}` : undefined,
});

export default function WorkingJobs({ working }: { working: DashboardJob[] }) {
    usePoll(15000);

    return (
        <DashboardSection title="Jobs I’m doing" count={working.length}>
            <JobList
                rows={working.map(toRow)}
                empty="No jobs assigned to you yet."
            />
        </DashboardSection>
    );
}

WorkingJobs.layout = {
    breadcrumbs: [{ title: 'Jobs I’m doing', href: '/dashboard/working' }],
};
