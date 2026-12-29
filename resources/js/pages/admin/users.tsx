import { Head } from '@inertiajs/react';
import { AdminPager, type Paginated } from '@/components/admin-pager';
import { CreateAdminForm } from '@/components/admin/users/create-admin-form';
import { UserFilters } from '@/components/admin/users/user-filters';
import { UserRow } from '@/components/admin/users/user-row';
import { UserSearch } from '@/components/admin/users/user-search';
import type { AdminUser, UserFilter } from '@/types';

type Props = {
    q: string;
    filter: UserFilter;
    users: Paginated<AdminUser>;
};

export default function AdminUsers({ q, filter, users }: Props) {
    return (
        <div className="mx-auto w-full max-w-5xl space-y-8 p-6">
            <Head title="Users" />
            <h1 className="font-heading text-2xl font-semibold">Users</h1>

            <CreateAdminForm />

            <section className="space-y-3">
                <UserFilters active={filter} q={q} />
                {/* Keyed so the uncontrolled input resets when the tab changes. */}
                <UserSearch key={filter} filter={filter} q={q} />

                {users.data.length === 0 && (
                    <p className="py-3 text-sm text-muted-foreground">
                        No users found.
                    </p>
                )}

                <ul className="divide-y">
                    {users.data.map((user) => (
                        <UserRow key={user.id} user={user} />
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
