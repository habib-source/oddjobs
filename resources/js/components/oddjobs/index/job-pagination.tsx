import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import type { PaginationLink } from '@/types';

export function JobPagination({ links }: { links: PaginationLink[] }) {
    return (
        <div className="mt-12 flex flex-wrap items-center justify-center gap-1">
            {links.map((link, i) => {
                const label = link.label
                    .replace(/&laquo;/g, '«')
                    .replace(/&raquo;/g, '»')
                    .replace(/&amp;/g, '&');

                return link.url ? (
                    <Link
                        key={i}
                        href={link.url}
                        preserveScroll
                        className={cn(
                            'inline-flex h-9 min-w-9 items-center justify-center rounded-sm border px-3 text-sm transition',
                            link.active
                                ? 'border-[#1b1b18] bg-[#1b1b18] text-white dark:border-[#EDEDEC] dark:bg-[#EDEDEC] dark:text-[#1b1b18]'
                                : 'border-[#19140035] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]',
                        )}
                    >
                        {label}
                    </Link>
                ) : (
                    <span
                        key={i}
                        className="inline-flex h-9 min-w-9 items-center justify-center rounded-sm border border-[#19140035] px-3 text-sm opacity-40 dark:border-[#3E3E3A]"
                    >
                        {label}
                    </span>
                );
            })}
        </div>
    );
}
