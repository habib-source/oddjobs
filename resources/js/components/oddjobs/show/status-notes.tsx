import { Link, usePage } from '@inertiajs/react';
import type { JobDetail } from '@/types';

type Props = {
    oddJob: JobDetail;
    isOwner: boolean;
    isWorker: boolean;
    canApply: boolean;
    roleCanApply: boolean;
    hasApplied: boolean;
};

export function StatusNotes({
    oddJob,
    isOwner,
    isWorker,
    canApply,
    roleCanApply,
    hasApplied,
}: Props) {
    const { user } = usePage().props.auth;
    const isOpen = oddJob.status === 'open';

    return (
        <>
            {(isOwner || isWorker) && oddJob.status === 'completed' && (
                <p className="text-center text-xs text-[#706f6c] dark:text-[#A1A09A]">
                    {oddJob.payment_status === 'paid'
                        ? 'This job is completed and paid.'
                        : isOwner
                          ? 'Completed. Mark it as paid once you have paid the worker.'
                          : 'Completed. Waiting for the client to mark it as paid.'}
                </p>
            )}
            {(isOwner || isWorker) && oddJob.status === 'cancelled' && (
                <p className="text-center text-xs text-[#706f6c] dark:text-[#A1A09A]">
                    This job was cancelled.
                </p>
            )}
            {!isOwner && !isWorker && !canApply && !hasApplied && !isOpen && (
                <p className="text-center text-xs text-[#706f6c] dark:text-[#A1A09A]">
                    This job is no longer accepting applications.
                </p>
            )}
            {!!user &&
                !isOwner &&
                isOpen &&
                !roleCanApply &&
                user.role !== 'admin' && (
                    <p className="text-center text-xs text-[#706f6c] dark:text-[#A1A09A]">
                        Your account can only post jobs.{' '}
                        <Link href="/settings/profile" className="underline">
                            Switch to Worker or Both
                        </Link>{' '}
                        to apply.
                    </p>
                )}
        </>
    );
}
