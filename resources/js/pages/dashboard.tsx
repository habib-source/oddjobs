import { Head, Link, router, usePoll } from '@inertiajs/react';
import { buttonVariants } from '@/components/ui/button';

type Job = {
    uuid: string;
    title: string;
    status: string;
    payment_status: 'unpaid' | 'paid';
    applications_count?: number;
    pending_applications_count?: number;
    worker?: { name: string } | null;
    client?: { name: string } | null;
};

type Application = { uuid: string; status: string; odd_job: Job | null };

type Props = {
    canPost: boolean;
    canApply: boolean;
    posted: Job[];
    working: Job[];
    applications: Application[];
    notifications: { id: string; message: string; job: string | null }[];
};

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

const stageOf = (job: Job): string => (job.status === 'completed' && job.payment_status === 'paid' ? 'paid' : job.status);

function Track({ job }: { job: Job }) {
    const stage = stageOf(job);
    const at = steps.indexOf(stage);

    return (
        <div className="w-44 shrink-0">
            <div className="flex gap-1" aria-hidden>
                {steps.map((s, i) => (
                    <span key={s} className={`h-1.5 flex-1 ${i <= at ? 'bg-[#f53003]' : 'bg-muted'}`} />
                ))}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
                {stepLabels[stage] ?? stage}
                {stage === 'completed' && ' · awaiting payment'}
            </p>
        </div>
    );
}

type Row = { key: string; job: Job; note?: string };

function Section({ title, empty, rows, children }: { title: string; empty: React.ReactNode; rows: Row[]; children?: React.ReactNode }) {
    return (
        <section>
            <div className="flex items-center justify-between gap-3">
                <h2 className="font-heading text-xl font-semibold">
                    {title} <span className="text-sm font-normal text-muted-foreground">({rows.length})</span>
                </h2>
                {children}
            </div>
            {rows.length === 0 && <p className="py-3 text-sm text-muted-foreground">{empty}</p>}
            <ul className="divide-y">
                {rows.map(({ key, job, note }) => (
                    <li key={key} className="flex flex-wrap items-center justify-between gap-3 py-3">
                        <div>
                            <Link href={`/oddjobs/${job.uuid}`} className="text-sm font-medium hover:underline">{job.title}</Link>
                            {note && <p className="text-xs text-muted-foreground">{note}</p>}
                        </div>
                        <Track job={job} />
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function Dashboard({ canPost, canApply, posted, working, applications, notifications }: Props) {
    usePoll(15000);

    const postedRows = posted.map((j) => {
        const parts = [`${j.applications_count ?? 0} application(s)`];
        if (j.pending_applications_count) parts.push(`${j.pending_applications_count} pending`);
        if (j.worker) parts.push(`assigned to ${j.worker.name}`);

        return { key: j.uuid, job: j, note: parts.join(' · ') };
    });

    const appliedRows = applications.flatMap((a) =>
        a.odd_job
            ? [{ key: a.uuid, job: a.odd_job, note: `Your application: ${a.status}${a.odd_job.client ? ` · posted by ${a.odd_job.client.name}` : ''}` }]
            : [],
    );

    const workingRows = working.map((j) => ({ key: j.uuid, job: j, note: j.client ? `For ${j.client.name}` : undefined }));

    return (
        <div className="mx-auto w-full max-w-4xl space-y-10 p-6">
            <Head title="My jobs" />

            {canPost && (
                <Section
                    title="Jobs I posted"
                    rows={postedRows}
                    empty="You haven’t posted a job yet."
                >
                    <Link href="/oddjobs/create" className={buttonVariants({ size: 'sm' })}>Post a job</Link>
                </Section>
            )}

            {canApply && (
                <>
                    <Section
                        title="Jobs I applied to"
                        rows={appliedRows}
                        empty={
                            <>You haven’t applied to anything yet. <Link href="/oddjobs" className="underline">Browse jobs</Link>.</>
                        }
                    >
                    </Section>

                    <Section title="Jobs I’m doing" rows={workingRows} empty="No jobs assigned to you yet." />
                </>
            )}

            <section>
                <h2 className="font-heading text-xl font-semibold">Recent updates</h2>
                {notifications.length === 0 && <p className="py-3 text-sm text-muted-foreground">Nothing new.</p>}
                {notifications.map((n) => (
                    <p key={n.id} className="py-2 text-sm">
                        <button type="button" className="text-left hover:underline" onClick={() => n.job && router.visit(`/oddjobs/${n.job}`)}>{n.message}</button>
                    </p>
                ))}
            </section>
        </div>
    );
}

Dashboard.layout = { breadcrumbs: [{ title: 'My jobs', href: '/dashboard' }] };
