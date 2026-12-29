import { Button } from '@/components/ui/button';
import type { useJobActions } from '@/hooks/use-job-actions';
import type { JobDetail } from '@/types';

type Props = {
    oddJob: JobDetail;
    isOwner: boolean;
    canCancel: boolean;
    hasApplications: boolean;
    actions: ReturnType<typeof useJobActions>;
};

export function OwnerActions({
    oddJob,
    isOwner,
    canCancel,
    hasApplications,
    actions,
}: Props) {
    return (
        <>
            {isOwner && oddJob.status === 'draft' && (
                <div className="space-y-2">
                    <p className="text-center text-xs text-muted-foreground">
                        This job is saved as a draft and is only visible to you.
                    </p>
                    <Button className="w-full" onClick={actions.publish}>
                        Open the job
                    </Button>
                </div>
            )}
            {isOwner && oddJob.status === 'in_progress' && (
                <Button onClick={actions.complete}>Mark job completed</Button>
            )}
            {isOwner &&
                oddJob.status === 'completed' &&
                oddJob.payment_status === 'unpaid' && (
                    <Button onClick={actions.pay}>Mark job as paid</Button>
                )}
            {canCancel && (
                <Button
                    variant="outline"
                    className="border-red-600/60 text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                    onClick={actions.cancel}
                >
                    Cancel job
                </Button>
            )}
            {isOwner && oddJob.status === 'open' && !hasApplications && (
                <p className="text-center text-xs text-[#706f6c] dark:text-[#A1A09A]">
                    Waiting for applicants.
                </p>
            )}
        </>
    );
}
