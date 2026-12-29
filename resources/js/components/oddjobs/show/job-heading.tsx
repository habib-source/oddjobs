import { Badge } from '@/components/ui/badge';
import { timeAgo } from '@/lib/format';
import { jobStatusVariant } from '@/lib/status-styles';
import type { JobDetail } from '@/types';

export function JobHeading({ oddJob }: { oddJob: JobDetail }) {
    const statusMeta = jobStatusVariant[oddJob.status];

    return (
        <header className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
                {oddJob.category && (
                    <Badge variant="outline">{oddJob.category.name}</Badge>
                )}
                <Badge variant="outline" className={statusMeta.className}>
                    {statusMeta.label}
                </Badge>
                {oddJob.status === 'completed' &&
                    oddJob.payment_status === 'paid' && (
                        <Badge
                            variant="outline"
                            className="border-emerald-600 text-emerald-700 dark:border-emerald-500 dark:text-emerald-400"
                        >
                            Paid
                        </Badge>
                    )}
                {oddJob.status === 'completed' &&
                    oddJob.payment_status === 'unpaid' && (
                        <Badge
                            variant="outline"
                            className="border-amber-600 text-amber-700 dark:border-amber-500 dark:text-amber-400"
                        >
                            Awaiting payment
                        </Badge>
                    )}
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {oddJob.title}
            </h1>

            <p className="text-sm text-[#706f6c] dark:text-[#A1A09A]">
                Posted {timeAgo(oddJob.published_at)} by{' '}
                <span className="font-medium text-[#1b1b18] dark:text-[#EDEDEC]">
                    {oddJob.client.name}
                </span>
                {oddJob.location && <> · {oddJob.location}</>}
            </p>
        </header>
    );
}
