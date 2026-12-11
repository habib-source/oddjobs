import { Head, Link, router, usePoll } from '@inertiajs/react';

type Job = { uuid: string; title: string; status: string; applications_count?: number };
type Props = {
    posted: Job[];
    working: Job[];
    applications: { uuid: string; status: string; odd_job: Job | null }[];
    notifications: { id: string; message: string; job: string | null }[];
};

const steps = ['open', 'in_progress', 'completed'];
const label = (s: string) => s.replace('_', ' ');

function Track({ status }: { status: string }) {
    const at = steps.indexOf(status);

    return (
        <div className="w-40 shrink-0">
            <div className="flex gap-1" aria-hidden>
                {steps.map((s, i) => (
                    <span key={s} className={`h-1.5 flex-1 ${i <= at ? 'bg-[#f53003]' : 'bg-muted'}`} />
                ))}
            </div>
            <p className="mt-1 text-xs capitalize text-muted-foreground">{label(status)}</p>
        </div>
    );
}

function Section({ title, empty, rows }: { title: string; empty: string; rows: { key: string; job: Job; note?: string }[] }) {
    return (
        <section>
            <h2 className="font-heading text-xl font-semibold">{title}</h2>
            {rows.length === 0 && <p className="py-3 text-sm text-muted-foreground">{empty}</p>}
            <ul className="divide-y">
                {rows.map(({ key, job, note }) => (
                    <li key={key} className="flex flex-wrap items-center justify-between gap-3 py-3">
                        <div>
                            <Link href={`/oddjobs/${job.uuid}`} className="text-sm font-medium hover:underline">{job.title}</Link>
                            <p className="text-xs text-muted-foreground">{note}</p>
                        </div>
                        <Track status={job.status} />
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function Dashboard({ posted, working, applications, notifications }: Props) {
    usePoll(15000);

    return (
        <div className="mx-auto w-full max-w-4xl space-y-10 p-6">
            <Head title="My jobs" />
            <Section title="Jobs I posted" empty="You haven’t posted a job yet." rows={posted.map((j) => ({ key: j.uuid, job: j, note: `${j.applications_count} application(s)` }))} />
            <Section title="Jobs I’m doing" empty="No jobs assigned to you yet." rows={working.map((j) => ({ key: j.uuid, job: j }))} />
            <Section title="My applications" empty="You haven’t applied to anything yet." rows={applications.flatMap((a) => (a.odd_job ? [{ key: a.uuid, job: a.odd_job, note: `Your application: ${a.status}` }] : []))} />
            <section>
                <h2 className="font-heading text-xl font-semibold">Recent updates</h2>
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
