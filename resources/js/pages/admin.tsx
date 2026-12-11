import { Head, Link, router, useForm, usePoll } from '@inertiajs/react';
import { JobActions } from '@/components/job-actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type Props = {
    q: string;
    stats: Record<string, number>;
    jobs: {
        data: { uuid: string; title: string; status: string; deleted_at: string | null; client: { name: string } | null }[];
        prev_page_url: string | null;
        next_page_url: string | null;
    };
    users: { id: number; name: string; email: string; role: string; deleted_at: string | null }[];
};

export default function Admin({ q, stats, jobs, users }: Props) {
    usePoll(30000);
    const adminForm = useForm({ name: '', email: '', password: '' });

    const toggle = (id: number, suspended: boolean) => {
        if (confirm(suspended ? 'Restore this user?' : 'Suspend this user? Their open jobs are cancelled and pending applications withdrawn.')) {
            router.post(`/admin/users/${id}/toggle`, {}, { preserveScroll: true });
        }
    };

    return (
        <div className="mx-auto w-full max-w-5xl space-y-8 p-6">
            <Head title="Admin" />
            <dl className="flex flex-wrap gap-8">
                {Object.entries(stats).map(([name, total]) => (
                    <div key={name}>
                        <dt className="text-xs capitalize text-muted-foreground">{name.replace('_', ' ')}</dt>
                        <dd className="text-2xl font-semibold">{total}</dd>
                    </div>
                ))}
            </dl>
            <section>
                <h2 className="font-heading text-xl font-semibold">Jobs</h2>
                <Input type="search" aria-label="Search jobs" placeholder="Search by title, then press Enter" defaultValue={q} onKeyDown={(e) => e.key === 'Enter' && router.get('/admin', { q: e.currentTarget.value })} />
                <ul className="divide-y">
                    {jobs.data.map((j) => (
                        <li key={j.uuid} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                            <div>
                                {j.deleted_at ? j.title : <Link href={`/oddjobs/${j.uuid}`} className="hover:underline">{j.title}</Link>}
                                <p className="text-xs text-muted-foreground">{j.client?.name}, {j.deleted_at ? 'removed' : j.status.replace('_', ' ')}</p>
                            </div>
                            <JobActions uuid={j.uuid} removed={!!j.deleted_at} open={!['completed', 'cancelled'].includes(j.status)} />
                        </li>
                    ))}
                </ul>
                <div className="flex gap-4 text-sm underline">
                    {jobs.prev_page_url && <Link href={jobs.prev_page_url}>Previous</Link>}
                    {jobs.next_page_url && <Link href={jobs.next_page_url}>Next</Link>}
                </div>
            </section>
            <section className="space-y-3">
                <h2 className="font-heading text-xl font-semibold">Create admin user</h2>
                <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); adminForm.post('/admin/users/admin', { onSuccess: () => adminForm.reset() }); }}>
                    <Input placeholder="Name" value={adminForm.data.name} onChange={(e) => adminForm.setData('name', e.target.value)} required />
                    <Input type="email" placeholder="Email" value={adminForm.data.email} onChange={(e) => adminForm.setData('email', e.target.value)} required />
                    <Input type="password" placeholder="Password (min 8)" value={adminForm.data.password} onChange={(e) => adminForm.setData('password', e.target.value)} required minLength={8} />
                    <Button type="submit" disabled={adminForm.processing}>Create admin</Button>
                </form>
            </section>
            <section>
                <h2 className="font-heading text-xl font-semibold">Users</h2>
                <ul className="divide-y">
                    {users.map((u) => (
                        <li key={u.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                            <span className="min-w-0 truncate">{u.name} ({u.email}), {u.deleted_at ? 'suspended' : u.role}</span>
                            {u.role !== 'admin' && (
                                <Button size="xs" variant="outline" onClick={() => toggle(u.id, !!u.deleted_at)}>{u.deleted_at ? 'Restore' : 'Suspend'}</Button>
                            )}
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

Admin.layout = { breadcrumbs: [{ title: 'Admin', href: '/admin' }] };
