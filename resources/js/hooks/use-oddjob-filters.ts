import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { JobFilters } from '@/types';

export function useOddjobFilters(filters: JobFilters) {
    const appliedSearch = filters.q ?? '';
    const appliedCategory = filters.category_id
        ? String(filters.category_id)
        : 'all';

    const [search, setSearch] = useState(appliedSearch);
    const [categoryId, setCategoryId] = useState(appliedCategory);

    // Debounced filter — re-runs the query after 300ms of no typing.
    useEffect(() => {
        if (search.trim() === appliedSearch && categoryId === appliedCategory) {
            return;
        }

        const timer = setTimeout(() => {
            const params: Record<string, string> = {};
            if (search.trim()) params.q = search.trim();
            if (categoryId !== 'all') params.category_id = categoryId;

            router.get('/oddjobs', params, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
                only: ['oddJobs', 'filters'],
            });
        }, 300);

        return () => clearTimeout(timer);
    }, [search, categoryId, appliedSearch, appliedCategory]);

    const clear = () => {
        setSearch('');
        setCategoryId('all');
    };

    const hasActiveFilters = search !== '' || categoryId !== 'all';

    return {
        search,
        setSearch,
        categoryId,
        setCategoryId,
        clear,
        hasActiveFilters,
    };
}
