import { Link } from '@inertiajs/react';

export type Paginated<T> = {
    data: T[];
    prev_page_url: string | null;
    next_page_url: string | null;
    total?: number;
};

export function AdminPager({ page }: { page: Paginated<unknown> }) {
    if (!page.prev_page_url && !page.next_page_url) return null;

    return (
        <div className="flex gap-4 pt-3 text-sm underline">
            {page.prev_page_url && <Link href={page.prev_page_url}>Previous</Link>}
            {page.next_page_url && <Link href={page.next_page_url}>Next</Link>}
        </div>
    );
}
