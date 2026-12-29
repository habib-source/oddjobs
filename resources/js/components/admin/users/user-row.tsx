import { router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import type { AdminUser } from '@/types';

export function UserRow({ user }: { user: AdminUser }) {
    const suspended = !!user.deleted_at;

    const toggle = () => {
        const question = suspended
            ? 'Restore this user?'
            : 'Suspend this user? Their open jobs are cancelled and pending applications withdrawn.';

        if (confirm(question)) {
            router.post(
                `/admin/users/${user.id}/toggle`,
                {},
                { preserveScroll: true },
            );
        }
    };

    return (
        <li className="flex items-center justify-between gap-3 py-2 text-sm">
            <span className="min-w-0 truncate">
                {user.name} ({user.email}),{' '}
                {suspended ? 'suspended' : user.role}
            </span>
            {user.role !== 'admin' && (
                <Button size="xs" variant="outline" onClick={toggle}>
                    {suspended ? 'Restore' : 'Suspend'}
                </Button>
            )}
        </li>
    );
}
