import { Link } from '@inertiajs/react';
import type { UserFilter } from '@/types';

const filters: { key: UserFilter; label: string }[] = [
    { key: 'all', label: 'All users' },
    { key: 'clients', label: 'Clients' },
    { key: 'workers', label: 'Workers' },
    { key: 'admins', label: 'Admins' },
    { key: 'suspended', label: 'Suspended' },
];

export function UserFilters({ active, q }: { active: UserFilter; q: string }) {
    return (
        <nav className="flex flex-wrap gap-2" aria-label="User filters">
            {filters.map((f) => (
                <Link
                    key={f.key}
                    href="/admin/users"
                    data={{ filter: f.key, ...(q ? { q } : {}) }}
                    preserveScroll
                    aria-current={active === f.key ? 'page' : undefined}
                    className={`rounded-md border px-3 py-1.5 text-sm ${active === f.key ? 'border-foreground bg-foreground text-background' : 'hover:bg-muted'}`}
                >
                    {f.label}
                </Link>
            ))}
        </nav>
    );
}
