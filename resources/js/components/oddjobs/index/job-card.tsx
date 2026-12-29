import { Link } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { payLabel, timeAgo } from '@/lib/format';
import type { ListedJob } from '@/types';

const payMethodLabel: Record<string, string> = {
    cash: 'Cash',
    snacks: 'Snacks',
    promise: 'Promise',
    bank_transfer: 'Bank transfer',
    other: 'Other',
};

export function JobCard({ job }: { job: ListedJob }) {
    return (
        <Card className="flex flex-col transition hover:border-[#f53003]">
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
    );
}
