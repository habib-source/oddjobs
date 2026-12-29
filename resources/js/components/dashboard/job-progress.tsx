import type { DashboardJob } from '@/types';

// Completed and Paid are separate stages: a job can be done but still unpaid.
const steps = ['open', 'in_progress', 'completed', 'paid'];
const stepLabels: Record<string, string> = {
    open: 'Open',
    in_progress: 'In progress',
    completed: 'Completed',
    paid: 'Paid',
    draft: 'Draft',
    cancelled: 'Cancelled',
};

const stageOf = (job: DashboardJob) =>
    job.status === 'completed' && job.payment_status === 'paid'
        ? 'paid'
        : job.status;

export function JobProgress({ job }: { job: DashboardJob }) {
    const stage = stageOf(job);
    const at = steps.indexOf(stage);

    return (
        <div className="w-44 shrink-0">
            <div className="flex gap-1" aria-hidden>
                {steps.map((step, i) => (
                    <span
                        key={step}
                        className={`h-1.5 flex-1 ${i <= at ? 'bg-[#f53003]' : 'bg-muted'}`}
                    />
                ))}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
                {stepLabels[stage] ?? stage}
                {stage === 'completed' && ' · awaiting payment'}
            </p>
        </div>
    );
}
