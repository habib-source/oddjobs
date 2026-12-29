import { router } from '@inertiajs/react';
import type { JobDetail, MyApplication } from '@/types';

const post = (url: string, question?: string) => {
    if (question && !confirm(question)) return;
    router.post(url, {}, { preserveScroll: true });
};

/** Every state change available from the job page. */
export function useJobActions(
    oddJob: JobDetail,
    myApplication: MyApplication | null,
) {
    const job = `/oddjobs/${oddJob.uuid}`;

    return {
        publish: () => router.post(`${job}/publish`),
        accept: (uuid: string) =>
            post(
                `/applications/${uuid}/accept`,
                'Accept this application? All other pending applications will be rejected.',
            ),
        reject: (uuid: string) => post(`/applications/${uuid}/reject`),
        withdraw: () => {
            if (myApplication) {
                post(
                    `/applications/${myApplication.uuid}/withdraw`,
                    'Withdraw your application?',
                );
            }
        },
        // Two separate stages: the work is done (complete), then the worker is paid (pay).
        complete: () =>
            post(
                `${job}/complete`,
                'Mark this job as completed? You can mark it as paid afterwards.',
            ),
        pay: () =>
            post(`${job}/pay`, 'Mark this job as paid? This cannot be undone.'),
        cancel: () =>
            post(
                `${job}/cancel`,
                oddJob.status === 'in_progress'
                    ? 'Cancel this job? The assigned worker will be notified.'
                    : 'Cancel this job? Pending applications will be rejected.',
            ),
    };
}
