import { Head, Link, router, usePoll } from '@inertiajs/react';
import { AdminPager, type Paginated } from '@/components/admin-pager';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

type AdminApplication = {
    uuid: string;
    status: string;
    message: string;
    proposed_pay: number | null;
    created_at: string | null;
    user: { name: string; email: string } | null;
    job: { uuid: string; title: string; status: string; removed: boolean; client: string | null } | null;
};

type Props = {
    q: string;
    applications: Paginated<AdminApplication>;
};

const statusClass: Record<string, string> = {
    pending: 'border-amber-600 text-amber-700 dark:text-amber-400',
    accepted: 'border-emerald-600 text-emerald-700 dark:text-emerald-400',
    rejected: 'border-red-600 text-red-700 dark:text-red-400',
    withdrawn: 'text-muted-foreground',
};

export default function AdminApplications({ q, applications }: Props) {
    usePoll(30000);

    return (
        <div className="mx-auto w-full max-w-5xl space-y-6 p-6">
            <Head title="Applications" />
            <h1 className="font-heading text-2xl font-semibold">Applications</h1>

            <div className="space-y-3">
                <Input
                    type="search"
                    aria-label="Search by job title"
                    placeholder="Search by job title, then press Enter"
                    defaultValue={q}
                    onKeyDown={(e) => e.key === 'Enter' && router.get('/admin/applications', { q: e.currentTarget.value })}
                />

                {applications.data.length === 0 && <p className="py-3 text-sm text-muted-foreground">No applications yet.</p>}

                <ul className="divide-y">
                    {applications.data.map((a) => (
                        <li key={a.uuid} className="space-y-1 py-3 text-sm">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="font-medium">{a.user?.name ?? 'Deleted user'}</span>
                                <span className="text-xs text-muted-foreground">{a.user?.email}</span>
                                <Badge variant="outline" className={statusClass[a.status]}>{a.status}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                for{' '}
                                {a.job ? (
                                    a.job.removed ? (
                                        `${a.job.title} (removed)`
                                    ) : (
                                        <Link href={`/oddjobs/${a.job.uuid}`} className="underline">
                                            {a.job.title}
                                        </Link>
                                    )
                                ) : (
                                    'a deleted job'
                                )}
                                {a.job?.client && `, posted by ${a.job.client}`}
                                {a.proposed_pay !== null && `, proposed ¥${a.proposed_pay.toLocaleString()}`}
                            </p>
                            <p className="line-clamp-2 text-muted-foreground">{a.message}</p>
                        </li>
                    ))}
                </ul>

                <AdminPager page={applications} />
            </div>
        </div>
    );
}

AdminApplications.layout = {
    breadcrumbs: [
        { title: 'Applications', href: '/admin/applications' },
    ],
};
