import { TimelineItem } from '@/components/oddjobs/show/timeline-item';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import type { JobDetail } from '@/types';

export function JobTimeline({ oddJob }: { oddJob: JobDetail }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Timeline</CardTitle>
                <CardDescription>
                    Every state change, stamped by the database.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ol className="relative space-y-4 border-l border-[#e3e3e0] pl-5 dark:border-[#3E3E3A]">
                    <TimelineItem label="Posted" at={oddJob.published_at} />
                    <TimelineItem label="Assigned" at={oddJob.assigned_at} />
                    <TimelineItem label="Completed" at={oddJob.completed_at} />
                    <TimelineItem label="Cancelled" at={oddJob.cancelled_at} />
                    <TimelineItem label="Paid" at={oddJob.paid_at} />
                </ol>
            </CardContent>
        </Card>
    );
}
