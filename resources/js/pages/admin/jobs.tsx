import { Head, Link, router, usePoll } from '@inertiajs/react';
import { AdminPager, type Paginated } from '@/components/admin-pager';
import { JobActions } from '@/components/job-actions';
import { Input } from '@/components/ui/input';

type JobFilter = 'all' | 'posted' | 'in_progress';

type AdminJob = {
    uuid: string;
    title: string;
    status: string;
    payment_status: 'unpaid' | 'paid';
    deleted_at: string | null;
    applications_count: number;
    client: { name: string } | null;
    worker: { name: string } | null;
};

type Props = {
    q: string;
    filter: JobFilter;
    jobs: Paginated<AdminJob>;
};

const filters: { key: JobFilter; label: string }[] = [
    { key: 'all', label: 'All jobs' },
    { key: 'posted', label: 'Posted (open)' },
    { key: 'in_progress', label: 'In progress' },
];

const pretty = (s: string) => s.replace(/_/g, ' ');

export default function AdminJobs({ q, filter, jobs }: Props) {
    usePoll(30000);

    return (
        <div className="mx-auto w-full max-w-5xl space-y-6 p-6">
            <Head title="Jobs" />
            <h1 className="font-heading text-2xl font-semibold">Jobs</h1>

            <div className="space-y-3">
                <nav className="flex flex-wrap gap-2" aria-label="Job filters">
                    {filters.map((f) => (
                        <Link
                            key={f.key}
                            href="/admin/jobs"
                            data={{ filter: f.key, ...(q ? { q } : {}) }}
                            preserveScroll
                            aria-current={filter === f.key ? 'page' : undefined}
                            className={`rounded-md border px-3 py-1.5 text-sm ${filter === f.key ? 'border-foreground bg-foreground text-background' : 'hover:bg-muted'}`}
                        >
                            {f.label}
                        </Link>
                    ))}
                </nav>

                <Input
                    key={filter}
                    type="search"
                    aria-label="Search by job title"
                    placeholder="Search by job title, then press Enter"
                    defaultValue={q}
                    onKeyDown={(e) => e.key === 'Enter' && router.get('/admin/jobs', { filter, q: e.currentTarget.value })}
                />

                {jobs.data.length === 0 && <p className="py-3 text-sm text-muted-foreground">No jobs here.</p>}

                <ul className="divide-y">
                    {jobs.data.map((j) => (
                        <li key={j.uuid} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                            <div>
                                {j.deleted_at ? j.title : <Link href={`/oddjobs/${j.uuid}`} className="hover:underline">{j.title}</Link>}
                                <p className="text-xs text-muted-foreground">
                                    {j.client?.name}, {j.deleted_at ? 'removed' : pretty(j.status)}
                                    {!j.deleted_at && j.status === 'completed' && `, ${j.payment_status}`}
                                    {j.worker && `, worker: ${j.worker.name}`}
                                    {`, ${j.applications_count} application(s)`}
                                </p>
                            </div>
                            <JobActions uuid={j.uuid} removed={!!j.deleted_at} open={!['completed', 'cancelled'].includes(j.status)} />
                        </li>
                    ))}
                </ul>

                <AdminPager page={jobs} />
            </div>
        </div>
    );
}

AdminJobs.layout = {
    breadcrumbs: [
        { title: 'Jobs', href: '/admin/jobs' },
    ],
};
