import { router } from '@inertiajs/react';
import { Input } from '@/components/ui/input';
import type { UserFilter } from '@/types';

export function UserSearch({ filter, q }: { filter: UserFilter; q: string }) {
    return (
        <Input
            type="search"
            aria-label="Search by name or email"
            placeholder="Search by name or email, then press Enter"
            defaultValue={q}
            onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    router.get('/admin/users', {
                        filter,
                        q: e.currentTarget.value,
                    });
                }
            }}
        />
    );
}
