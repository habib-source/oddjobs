import type { ApplicationStatus, JobStatus } from '@/types';

export const jobStatusVariant: Record<
    JobStatus,
    { label: string; className: string }
> = {
    draft: {
        label: 'Draft',
        className:
            'border-[#19140035] text-[#706f6c] dark:border-[#3E3E3A] dark:text-[#A1A09A]',
    },
    open: {
        label: 'Open',
        className:
            'border-emerald-600 text-emerald-700 dark:border-emerald-500 dark:text-emerald-400',
    },
    in_progress: {
        label: 'In progress',
        className:
            'border-amber-600 text-amber-700 dark:border-amber-500 dark:text-amber-400',
    },
    completed: {
        label: 'Completed',
        className:
            'border-blue-600 text-blue-700 dark:border-blue-500 dark:text-blue-400',
    },
    cancelled: {
        label: 'Cancelled',
        className:
            'border-red-600 text-red-700 dark:border-red-500 dark:text-red-400',
    },
};

export const appStatusVariant: Record<
    ApplicationStatus,
    { label: string; className: string }
> = {
    pending: {
        label: 'Pending',
        className:
            'border-amber-600 text-amber-700 dark:border-amber-500 dark:text-amber-400',
    },
    accepted: {
        label: 'Accepted',
        className:
            'border-emerald-600 text-emerald-700 dark:border-emerald-500 dark:text-emerald-400',
    },
    rejected: {
        label: 'Rejected',
        className:
            'border-red-600 text-red-700 dark:border-red-500 dark:text-red-400',
    },
    withdrawn: {
        label: 'Withdrawn',
        className:
            'border-[#19140035] text-[#706f6c] dark:border-[#3E3E3A] dark:text-[#A1A09A]',
    },
};
