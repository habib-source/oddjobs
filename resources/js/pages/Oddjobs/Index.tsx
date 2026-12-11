import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { dashboard, login } from '@/routes';
/* @chisel-registration */
import { register } from '@/routes';
/* @end-chisel-registration */

import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

type Job = {
    uuid: string;
    title: string;
    description: string;
    pay_amount: number;
    pay_method: string;
    location: string | null;
    status: string;
    published_at: string | null;
    client: { name: string };
    category: { name: string; slug: string } | null;
};

type PaginationLink = { url: string | null; label: string; active: boolean };

type Props = {
    oddJobs: {
        data: Job[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number | null;
        to: number | null;
        links: PaginationLink[];
    };
    categories: { id: number; name: string; slug: string }[];
    filters: { q: string | null; category_id: number | null };
};

const payMethodLabel: Record<string, string> = {
    cash: 'Cash',
    snacks: 'Snacks',
    promise: 'Promise',
    bank_transfer: 'Bank transfer',
    other: 'Other',
};

const payLabel = (amount: number, method: string): string => {
    if (method === 'promise') return 'Promise (probably)';
    if (method === 'snacks') return `¥${amount.toLocaleString()} + snacks`;
    return `¥${amount.toLocaleString()}`;
};

const timeAgo = (iso: string | null): string => {
    if (!iso) return '—';
    const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
    return new Date(iso).toLocaleDateString();
};

export default function OddjobsIndex({ oddJobs, categories, filters }: Props) {
    const { auth } = usePage().props as any;

    const [search, setSearch] = useState(filters.q ?? '');
    const [categoryId, setCategoryId] = useState<string>(
        filters.category_id ? String(filters.category_id) : 'all',
    );

    // Debounced filter — re-runs the query after 300ms of no typing.
    useEffect(() => {
        if (search === (filters.q ?? '') && categoryId === (filters.category_id ? String(filters.category_id) : 'all')) {
            return;
        }

        const t = setTimeout(() => {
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

        return () => clearTimeout(t);
    }, [search, categoryId]);

    const hasActiveFilters = search !== '' || categoryId !== 'all';

    return (
        <>
            <Head title="Odd jobs" />

            <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                {/* Header */}
                <header className="sticky top-0 z-20 border-b border-[#19140035] bg-[#FDFDFC]/85 backdrop-blur-md dark:border-[#3E3E3A] dark:bg-[#0a0a0a]/85">
                    <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
                        <Link href="/" className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f53003] text-sm font-bold text-white dark:bg-[#FF4433]">
                                銀
                            </span>
                            <span className="flex flex-col leading-tight">
                                <span className="text-sm font-semibold tracking-wide">
                                    Gin-chan&apos;s Odd Jobs
                                </span>
                                <span className="text-[11px] text-[#706f6c] dark:text-[#A1A09A]">
                                    万事屋 · Yorozuya Job Board
                                </span>
                            </span>
                        </Link>

                        <div className="flex items-center gap-2 text-sm">
                            {auth.user ? (
                                <>
                                    <Link href={dashboard()} className={buttonVariants({variant: 'outline', size: 'sm'})}>Dashboard</Link>
                                    {['client', 'both'].includes(auth.user.role) && <Link href="/oddjobs/create" className={buttonVariants({size: 'sm'})}>Post a job</Link>}
                                </>
                            ) : (
                                <>
                                    <Link href={login()} className={buttonVariants({variant: 'ghost', size: 'sm'})}>Log in</Link>
                                    {/* @chisel-registration */}
                                    <Link href={register()} className={buttonVariants({variant: 'outline', size: 'sm'})}>Register</Link>
                                    {/* @end-chisel-registration */}
                                </>
                            )}
                        </div>
                    </nav>
                </header>

                <main className="mx-auto w-full max-w-6xl px-6 py-12">
                    {/* Page header */}
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                Open odd jobs
                            </h1>
                            <p className="mt-2 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                Every gig on the board. Weirdness not filtered out.
                            </p>
                        </div>
                        {auth.user && ['client', 'both'].includes(auth.user.role) && (
                            <Link href="/oddjobs/create" className={buttonVariants({})}>Post a job</Link>
                        )}
                    </div>

                    {/* Filters */}
                    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Input
                            type="search"
                            placeholder="Search titles and descriptions…"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="sm:max-w-md"
                        />

                        <Select value={categoryId} onValueChange={(v) => setCategoryId(v ?? 'all')} items={[{ value: 'all', label: 'All categories' }, ...categories.map((c) => ({ value: String(c.id), label: c.name }))]}>
                            <SelectTrigger className="sm:w-56">
                                <SelectValue placeholder="All categories" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All categories</SelectItem>
                                {categories.map((c) => (
                                    <SelectItem key={c.id} value={String(c.id)}>
                                        {c.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        {hasActiveFilters && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                    setSearch('');
                                    setCategoryId('all');
                                }}
                            >
                                Clear filters
                            </Button>
                        )}
                    </div>

                    {/* Result count */}
                    <div className="mb-4 flex items-center justify-between text-sm text-[#706f6c] dark:text-[#A1A09A]">
                        <span>
                            {oddJobs.total === 0
                                ? 'No results'
                                : `Showing ${oddJobs.from}–${oddJobs.to} of ${oddJobs.total}`}
                        </span>
                    </div>

                    <Separator className="mb-6" />

                    {/* Grid */}
                    {oddJobs.data.length === 0 ? (
                        <Card className="border-dashed">
                            <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
                                <h3 className="text-lg font-semibold">Nothing here</h3>
                                <p className="max-w-md text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                    No open odd jobs match your filters. Try clearing them, or post the
                                    first one — Gin-san is asleep anyway.
                                </p>
                                {hasActiveFilters && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                            setSearch('');
                                            setCategoryId('all');
                                        }}
                                    >
                                        Clear filters
                                    </Button>
                                )}
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {oddJobs.data.map((job) => (
                                <Card key={job.uuid} className="flex flex-col transition hover:border-[#f53003]">
                                    <CardHeader>
                                        <div className="mb-2 flex items-start justify-between gap-3">
                                            {job.category ? (
                                                <Badge variant="outline">{job.category.name}</Badge>
                                            ) : (
                                                <span />
                                            )}
                                            <span className="text-xs text-[#706f6c] dark:text-[#A1A09A]">
                                                {timeAgo(job.published_at)}
                                            </span>
                                        </div>
                                        <CardTitle className="text-base leading-snug">
                                            <Link
                                                href={`/oddjobs/${job.uuid}`}
                                                className="hover:underline"
                                            >
                                                {job.title}
                                            </Link>
                                        </CardTitle>
                                    </CardHeader>

                                    <CardContent className="flex-1">
                                        <p className="line-clamp-3 text-sm leading-6 text-[#706f6c] dark:text-[#A1A09A]">
                                            {job.description}
                                        </p>
                                    </CardContent>

                                    <CardFooter className="flex items-center justify-between gap-3 border-t pt-4">
                                        <div className="min-w-0">
                                            <div className="truncate text-xs text-[#706f6c] dark:text-[#A1A09A]">
                                                {job.client.name}
                                            </div>
                                            <div className="text-xs text-[#706f6c] dark:text-[#A1A09A]">
                                                {job.location ?? 'Kabuki District'}
                                            </div>
                                        </div>
                                        <div className="shrink-0 text-right">
                                            <div className="text-sm font-semibold text-[#f53003] dark:text-[#FF4433]">
                                                {payLabel(job.pay_amount, job.pay_method)}
                                            </div>
                                            <div className="text-[11px] text-[#706f6c] dark:text-[#A1A09A]">
                                                {payMethodLabel[job.pay_method] ?? job.pay_method}
                                            </div>
                                        </div>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {oddJobs.last_page > 1 && (
                        <div className="mt-12 flex flex-wrap items-center justify-center gap-1">
                            {oddJobs.links.map((link, i) => {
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
                    )}
                </main>
            </div>
        </>
    );
}
