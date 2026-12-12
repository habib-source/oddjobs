import { Head, usePoll } from '@inertiajs/react';

type Props = {
    stats: Record<string, number>;
};

const pretty = (s: string) => s.replace(/_/g, ' ');

export default function AdminOverview({ stats }: Props) {
    usePoll(30000);

    return (
        <div className="mx-auto w-full max-w-5xl space-y-6 p-6">
            <Head title="Overview" />
            <h1 className="font-heading text-2xl font-semibold">Overview</h1>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 md:grid-cols-4">
                {Object.entries(stats).map(([name, total]) => (
                    <div key={name}>
                        <dt className="text-xs capitalize text-muted-foreground">{pretty(name)}</dt>
                        <dd className="text-2xl font-semibold">{total}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

AdminOverview.layout = {
    breadcrumbs: [
        { title: 'Overview', href: '/admin/overview' },
    ],
};
