import { Head, Link, router, useForm } from '@inertiajs/react';
import { AdminPager, type Paginated } from '@/components/admin-pager';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type UserFilter = 'all' | 'clients' | 'workers' | 'admins' | 'suspended';

type AdminUser = {
    id: number;
    name: string;
    email: string;
    role: string;
    deleted_at: string | null;
};

type Props = {
    q: string;
    filter: UserFilter;
    users: Paginated<AdminUser>;
};

const filters: { key: UserFilter; label: string }[] = [
    { key: 'all', label: 'All users' },
    { key: 'clients', label: 'Clients' },
    { key: 'workers', label: 'Workers' },
    { key: 'admins', label: 'Admins' },
    { key: 'suspended', label: 'Suspended' },
];

export default function AdminUsers({ q, filter, users }: Props) {
    const adminForm = useForm({ name: '', email: '', password: '' });

    const toggle = (id: number, suspended: boolean) => {
        if (confirm(suspended ? 'Restore this user?' : 'Suspend this user? Their open jobs are cancelled and pending applications withdrawn.')) {
            router.post(`/admin/users/${id}/toggle`, {}, { preserveScroll: true });
        }
    };

    return (
        <div className="mx-auto w-full max-w-5xl space-y-8 p-6">
            <Head title="Users" />
            <h1 className="font-heading text-2xl font-semibold">Users</h1>

            <section className="space-y-3">
                <h2 className="font-heading text-lg font-semibold">Create admin user</h2>
                <form
                    className="flex flex-wrap gap-2"
                    onSubmit={(e) => {
                        e.preventDefault();
                        adminForm.post('/admin/users/admin', { onSuccess: () => adminForm.reset() });
                    }}
                >
                    <Input placeholder="Name" value={adminForm.data.name} onChange={(e) => adminForm.setData('name', e.target.value)} required />
                    <Input type="email" placeholder="Email" value={adminForm.data.email} onChange={(e) => adminForm.setData('email', e.target.value)} required />
                    <Input type="password" placeholder="Password (min 8)" value={adminForm.data.password} onChange={(e) => adminForm.setData('password', e.target.value)} required minLength={8} />
                    <Button type="submit" disabled={adminForm.processing}>Create admin</Button>
                </form>
                {(adminForm.errors.name || adminForm.errors.email || adminForm.errors.password) && (
                    <p role="alert" className="text-sm text-destructive">{adminForm.errors.name ?? adminForm.errors.email ?? adminForm.errors.password}</p>
                )}
            </section>

            <section className="space-y-3">
                <nav className="flex flex-wrap gap-2" aria-label="User filters">
                    {filters.map((f) => (
                        <Link
                            key={f.key}
                            href="/admin/users"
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
                    aria-label="Search by name or email"
                    placeholder="Search by name or email, then press Enter"
                    defaultValue={q}
                    onKeyDown={(e) => e.key === 'Enter' && router.get('/admin/users', { filter, q: e.currentTarget.value })}
                />

                {users.data.length === 0 && <p className="py-3 text-sm text-muted-foreground">No users found.</p>}

                <ul className="divide-y">
                    {users.data.map((u) => (
                        <li key={u.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                            <span className="min-w-0 truncate">{u.name} ({u.email}), {u.deleted_at ? 'suspended' : u.role}</span>
                            {u.role !== 'admin' && (
                                <Button size="xs" variant="outline" onClick={() => toggle(u.id, !!u.deleted_at)}>
                                    {u.deleted_at ? 'Restore' : 'Suspend'}
                                </Button>
                            )}
                        </li>
                    ))}
                </ul>

                <AdminPager page={users} />
            </section>
        </div>
    );
}

AdminUsers.layout = {
    breadcrumbs: [{ title: 'Users', href: '/admin/users' }],
};
