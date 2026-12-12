import { Head, Link, router, usePage, usePoll } from '@inertiajs/react';
import { useState } from 'react';
import { dashboard, login } from '@/routes';
/* @chisel-registration */
import { register } from '@/routes';
/* @end-chisel-registration */

import { JobActions } from '@/components/job-actions';
import { Button, buttonVariants } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';

type ApplicationStatus = 'pending' | 'accepted' | 'rejected' | 'withdrawn';
type JobStatus = 'draft' | 'open' | 'in_progress' | 'completed' | 'cancelled';

type Contact = { name: string; email?: string | null; phone?: string | null };

type Oddjob = {
    uuid: string;
    title: string;
    description: string;
    pay_amount: number;
    pay_method: string;
    location: string | null;
    status: JobStatus;
    payment_status: 'unpaid' | 'paid';
    published_at: string | null;
    assigned_at: string | null;
    completed_at: string | null;
    cancelled_at: string | null;
    paid_at: string | null;
    client: Contact;
    worker: Contact | null;
    category: { name: string } | null;
};

type Application = {
    uuid: string;
    message: string;
    proposed_pay: number | null;
    status: ApplicationStatus;
    responded_at: string | null;
    created_at: string | null;
    user: { name: string; username: string | null };
};

type Props = {
    oddJob: Oddjob;
    applications: Application[];
    myApplication: { uuid: string; status: ApplicationStatus; message: string } | null;
    isOwner: boolean;
    isWorker: boolean;
    canPost: boolean;
    canApply: boolean;
    canCancel: boolean;
};

const timeAgo = (iso: string | null): string => {
    if (!iso) return '—';
    const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
    return new Date(iso).toLocaleDateString();
};

const payLabel = (amount: number, method: string): string => {
    if (method === 'promise') return 'Promise (probably)';
    if (method === 'snacks') return `¥${amount.toLocaleString()} + snacks`;
    return `¥${amount.toLocaleString()}`;
};

const jobStatusVariant: Record<JobStatus, { label: string; className: string }> = {
    draft:       { label: 'Draft',        className: 'border-[#19140035] text-[#706f6c] dark:border-[#3E3E3A] dark:text-[#A1A09A]' },
    open:        { label: 'Open',         className: 'border-emerald-600 text-emerald-700 dark:border-emerald-500 dark:text-emerald-400' },
    in_progress: { label: 'In progress',  className: 'border-amber-600 text-amber-700 dark:border-amber-500 dark:text-amber-400' },
    completed:   { label: 'Completed',    className: 'border-blue-600 text-blue-700 dark:border-blue-500 dark:text-blue-400' },
    cancelled:   { label: 'Cancelled',    className: 'border-red-600 text-red-700 dark:border-red-500 dark:text-red-400' },
};

const appStatusVariant: Record<ApplicationStatus, { label: string; className: string }> = {
    pending:   { label: 'Pending',   className: 'border-amber-600 text-amber-700 dark:border-amber-500 dark:text-amber-400' },
    accepted:  { label: 'Accepted',  className: 'border-emerald-600 text-emerald-700 dark:border-emerald-500 dark:text-emerald-400' },
    rejected:  { label: 'Rejected',  className: 'border-red-600 text-red-700 dark:border-red-500 dark:text-red-400' },
    withdrawn: { label: 'Withdrawn', className: 'border-[#19140035] text-[#706f6c] dark:border-[#3E3E3A] dark:text-[#A1A09A]' },
};

export default function OddjobShow({ oddJob, applications, myApplication, isOwner, isWorker, canApply: roleCanApply, canCancel }: Props) {
    const { auth, errors } = usePage().props as any;
    usePoll(15000);
    const [applyOpen, setApplyOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [proposedPay, setProposedPay] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const isOpen = oddJob.status === 'open';
    const canApply = !!auth.user && roleCanApply && !isOwner && !myApplication && isOpen;

    const submitApplication = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        router.post(
            `/oddjobs/${oddJob.uuid}/apply`,
            { message, proposed_pay: proposedPay || null },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setApplyOpen(false);
                    setMessage('');
                    setProposedPay('');
                },
                onFinish: () => setSubmitting(false),
            },
        );
    };

    const reject = (applicationUuid: string) => {
        router.post(`/applications/${applicationUuid}/reject`, {}, { preserveScroll: true });
    };

    const accept = (applicationUuid: string) => {
        if (!confirm('Accept this application? All other pending applications will be rejected.')) return;
        router.post(`/applications/${applicationUuid}/accept`, {}, { preserveScroll: true });
    };

    const withdraw = () => {
        if (!myApplication) return;
        if (!confirm('Withdraw your application?')) return;
        router.post(`/applications/${myApplication.uuid}/withdraw`, {}, { preserveScroll: true });
    };

    // Two separate stages: the work is done (complete), then the worker is paid (pay).
    const complete = () => {
        if (!confirm('Mark this job as completed? You can mark it as paid afterwards.')) return;
        router.post(`/oddjobs/${oddJob.uuid}/complete`, {}, { preserveScroll: true });
    };

    const pay = () => {
        if (!confirm('Mark this job as paid? This cannot be undone.')) return;
        router.post(`/oddjobs/${oddJob.uuid}/pay`, {}, { preserveScroll: true });
    };

    const cancelJob = () => {
        const warning = oddJob.status === 'in_progress'
            ? 'Cancel this job? The assigned worker will be notified.'
            : 'Cancel this job? Pending applications will be rejected.';
        if (!confirm(warning)) return;
        router.post(`/oddjobs/${oddJob.uuid}/cancel`, {}, { preserveScroll: true });
    };

    const statusMeta = jobStatusVariant[oddJob.status];

    return (
        <>
            <Head title={`${oddJob.title}`} />

            <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                {/* Header */}
                <header className="sticky top-0 z-20 border-b border-[#19140035] bg-[#FDFDFC]/85 backdrop-blur-md dark:border-[#3E3E3A] dark:bg-[#0a0a0a]/85">
                    <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
                        <Link href="/" className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f53003] text-sm font-bold text-white dark:bg-[#FF4433]">
                                銀
                            </span>
                            <span className="flex flex-col leading-tight">
                                <span className="text-sm font-semibold tracking-wide">Gin-chan&apos;s Odd Jobs</span>
                                <span className="text-[11px] text-[#706f6c] dark:text-[#A1A09A]">万事屋 · Yorozuya Job Board</span>
                            </span>
                        </Link>

                        <div className="flex items-center gap-2 text-sm">
                            {auth.user ? (
                                <>
                                    <Link href={dashboard()} className={buttonVariants({variant: 'outline', size: 'sm'})}>Dashboard</Link>
                                    <Link href="/oddjobs" className={buttonVariants({size: 'sm'})}>All jobs</Link>
                                </>
                            ) : (
                                <>
                                    <Link href={login()} className={buttonVariants({variant: 'ghost', size: 'sm'})}>Log in</Link>
                                    {/* @chisel-registration */}
                                    <Link href={register()} className={buttonVariants({variant: 'outline', size: 'sm'})}>Register</Link>
                                    {/* @end-chisel-registration */}
                                </>
                            )}
                        </div>
                    </nav>
                </header>

                <main className="mx-auto w-full max-w-6xl px-6 py-10">
                    <Link
                        href="/oddjobs"
                        className="text-sm text-[#706f6c] hover:text-[#f53003] dark:text-[#A1A09A] dark:hover:text-[#FF4433]"
                    >
                        ← Back to odd jobs
                    </Link>

                    <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
                        {/* Main column */}
                        <div className="space-y-6">
                            <header className="space-y-3">
                                <div className="flex flex-wrap items-center gap-2">
                                    {oddJob.category && <Badge variant="outline">{oddJob.category.name}</Badge>}
                                    <Badge variant="outline" className={statusMeta.className}>
                                        {statusMeta.label}
                                    </Badge>
                                    {oddJob.status === 'completed' && oddJob.payment_status === 'paid' && (
                                        <Badge variant="outline" className="border-emerald-600 text-emerald-700 dark:border-emerald-500 dark:text-emerald-400">
                                            Paid
                                        </Badge>
                                    )}
                                    {oddJob.status === 'completed' && oddJob.payment_status === 'unpaid' && (
                                        <Badge variant="outline" className="border-amber-600 text-amber-700 dark:border-amber-500 dark:text-amber-400">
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

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">The job</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="whitespace-pre-line text-sm leading-7 text-[#1b1b18] dark:text-[#EDEDEC]">
                                        {oddJob.description}
                                    </p>
                                </CardContent>
                            </Card>

                            {/* Timeline — time-variant history */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">Timeline</CardTitle>
                                    <CardDescription>Every state change, stamped by the database.</CardDescription>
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

                            {/* Applications — owner only */}
                            {isOwner && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-base">
                                            Applications ({applications.length})
                                        </CardTitle>
                                        <CardDescription>
                                            Accept one to move the job to <em>in progress</em>. Everyone else is auto-rejected.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        {applications.length === 0 ? (
                                            <p className="py-6 text-center text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                                No applications yet. Gin-san will show up eventually.
                                            </p>
                                        ) : (
                                            <ul className="divide-y divide-[#e3e3e0] dark:divide-[#3E3E3A]">
                                                {applications.map((app) => (
                                                    <li key={app.uuid} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between">
                                                        <div className="flex min-w-0 gap-3">
                                                            <Avatar className="h-9 w-9 shrink-0">
                                                                <AvatarFallback>
                                                                    {app.user.name.slice(0, 2).toUpperCase()}
                                                                </AvatarFallback>
                                                            </Avatar>
                                                            <div className="min-w-0">
                                                                <div className="flex flex-wrap items-center gap-2">
                                                                    <span className="text-sm font-medium">{app.user.name}</span>
                                                                    {app.user.username && (
                                                                        <span className="text-xs text-[#706f6c] dark:text-[#A1A09A]">
                                                                            @{app.user.username}
                                                                        </span>
                                                                    )}
                                                                    <Badge variant="outline" className={appStatusVariant[app.status].className}>
                                                                        {appStatusVariant[app.status].label}
                                                                    </Badge>
                                                                </div>
                                                                <p className="mt-1 whitespace-pre-line text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                                                    {app.message}
                                                                </p>
                                                                {app.proposed_pay !== null && (
                                                                    <p className="mt-1 text-xs text-[#706f6c] dark:text-[#A1A09A]">
                                                                        Proposed: ¥{app.proposed_pay.toLocaleString()}
                                                                    </p>
                                                                )}
                                                                <p className="mt-1 text-[11px] text-[#706f6c] dark:text-[#A1A09A]">
                                                                    Applied {timeAgo(app.created_at)}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        {app.status === 'pending' && oddJob.status === 'open' && (
                                                            <div className="flex shrink-0 gap-2">
                                                                <Button size="sm" onClick={() => accept(app.uuid)}>Accept</Button>
                                                                <Button size="sm" variant="outline" onClick={() => reject(app.uuid)}>Reject</Button>
                                                            </div>
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </CardContent>
                                </Card>
                            )}
                        </div>

                        {/* Sidebar */}
                        <aside className="space-y-4 lg:sticky lg:top-24">
                            {auth.user?.role === 'admin' && (
                                <JobActions uuid={oddJob.uuid} open={!['completed', 'cancelled'].includes(oddJob.status ?? '')} />
                            )}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">Pay</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold tracking-tight text-[#f53003] dark:text-[#FF4433]">
                                        {payLabel(oddJob.pay_amount, oddJob.pay_method ?? 'cash')}
                                    </div>
                                    <div className="mt-1 text-xs uppercase tracking-wider text-[#706f6c] dark:text-[#A1A09A]">
                                        {oddJob.pay_method?.replace('_', ' ')}
                                    </div>
                                </CardContent>
                                <Separator />
                                <CardFooter className="flex flex-col items-stretch gap-2 pt-4">
                                    {/* Not logged in */}
                                    {!auth.user && (
                                        <Link href={login()} className={buttonVariants({})}>Log in to apply</Link>
                                    )}

                                    {/* Owner view */}
                                    {isOwner && oddJob.status === 'draft' && (
                                        <div className="space-y-2">
                                            <p className="text-center text-xs text-muted-foreground">This job is saved as a draft and is only visible to you.</p>
                                            <Button className="w-full" onClick={() => router.post(`/oddjobs/${oddJob.uuid}/publish`)}>Open the job</Button>
                                        </div>
                                    )}
                                    {isOwner && oddJob.status === 'in_progress' && (
                                        <Button onClick={complete}>Mark job completed</Button>
                                    )}
                                    {isOwner && oddJob.status === 'completed' && oddJob.payment_status === 'unpaid' && (
                                        <Button onClick={pay}>Mark job as paid</Button>
                                    )}
                                    {canCancel && (
                                        <Button variant="outline" className="border-red-600/60 text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40" onClick={cancelJob}>
                                            Cancel job
                                        </Button>
                                    )}
                                    {isOwner && oddJob.status === 'open' && applications.length === 0 && (
                                        <p className="text-center text-xs text-[#706f6c] dark:text-[#A1A09A]">
                                            Waiting for applicants.
                                        </p>
                                    )}

                                    {/* Applicant view */}
                                    {canApply && (
                                        <Dialog open={applyOpen} onOpenChange={setApplyOpen}>
                                            <DialogTrigger render={<Button />}>Apply for this job</DialogTrigger>
                                            <DialogContent>
                                                <form onSubmit={submitApplication}>
                                                    <DialogHeader>
                                                        <DialogTitle>Apply to “{oddJob.title}”</DialogTitle>
                                                        <DialogDescription>
                                                            Convince {oddJob.client.name} you&apos;re the right kind of weird for this.
                                                        </DialogDescription>
                                                    </DialogHeader>

                                                    <div className="space-y-4 py-4">
                                                        {(errors.message || errors.proposed_pay) && (
                                                            <p role="alert" className="text-sm text-destructive">{errors.message ?? errors.proposed_pay}</p>
                                                        )}
                                                        <div className="space-y-2">
                                                            <Label htmlFor="message">Your pitch</Label>
                                                            <Textarea
                                                                id="message"
                                                                required
                                                                minLength={5}
                                                                rows={5}
                                                                value={message}
                                                                onChange={(e) => setMessage(e.target.value)}
                                                                placeholder="I can find any cat. I have a wooden sword."
                                                            />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <Label htmlFor="proposed_pay">
                                                                Proposed pay <span className="text-[#706f6c]">(optional)</span>
                                                            </Label>
                                                            <Input
                                                                id="proposed_pay"
                                                                type="number"
                                                                min={0}
                                                                step="1"
                                                                value={proposedPay}
                                                                onChange={(e) => setProposedPay(e.target.value)}
                                                                placeholder={String(oddJob.pay_amount)}
                                                            />
                                                        </div>
                                                    </div>

                                                    <DialogFooter>
                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            onClick={() => setApplyOpen(false)}
                                                            disabled={submitting}
                                                        >
                                                            Cancel
                                                        </Button>
                                                        <Button type="submit" disabled={submitting || message.trim().length < 5}>
                                                            {submitting ? 'Sending…' : 'Send application'}
                                                        </Button>
                                                    </DialogFooter>
                                                </form>
                                            </DialogContent>
                                        </Dialog>
                                    )}

                                    {/* Already applied */}
                                    {myApplication && (
                                        <>
                                            <Badge
                                                variant="outline"
                                                className={`justify-center py-1.5 ${appStatusVariant[myApplication.status].className}`}
                                            >
                                                Your application: {appStatusVariant[myApplication.status].label}
                                            </Badge>
                                            {myApplication.status === 'pending' && (
                                                <Button variant="outline" onClick={withdraw}>
                                                    Withdraw application
                                                </Button>
                                            )}
                                        </>
                                    )}

                                    {/* Owner shows status instead */}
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
                                    {!isOwner && !isWorker && !canApply && !myApplication && !isOpen && (
                                        <p className="text-center text-xs text-[#706f6c] dark:text-[#A1A09A]">
                                            This job is no longer accepting applications.
                                        </p>
                                    )}
                                    {!!auth.user && !isOwner && isOpen && !roleCanApply && auth.user.role !== 'admin' && (
                                        <p className="text-center text-xs text-[#706f6c] dark:text-[#A1A09A]">
                                            Your account can only post jobs.{' '}
                                            <Link href="/settings/profile" className="underline">Switch to Worker or Both</Link> to apply.
                                        </p>
                                    )}
                                </CardFooter>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">Client</CardTitle>
                                </CardHeader>
                                <CardContent className="flex items-center gap-3">
                                    <Avatar className="h-9 w-9">
                                        <AvatarFallback>
                                            {oddJob.client.name.slice(0, 2).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="text-sm font-medium">{oddJob.client.name}</div>
                                        <div className="text-xs text-[#706f6c] dark:text-[#A1A09A]">
                                            Kabuki District
                                        </div>
                                        <ContactLines person={oddJob.client} />
                                    </div>
                                </CardContent>
                            </Card>

                            {oddJob.worker && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-base">Assigned to</CardTitle>
                                    </CardHeader>
                                    <CardContent className="flex items-center gap-3">
                                        <Avatar className="h-9 w-9">
                                            <AvatarFallback>
                                                {oddJob.worker.name.slice(0, 2).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <div className="text-sm font-medium">{oddJob.worker.name}</div>
                                            <div className="text-xs text-[#706f6c] dark:text-[#A1A09A]">
                                                {isWorker ? 'That’s you' : 'Yorozuya staff'}
                                            </div>
                                            <ContactLines person={oddJob.worker} />
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                        </aside>
                    </div>
                </main>
            </div>
        </>
    );
}

function ContactLines({ person }: { person: Contact }) {
    if (!person.email && !person.phone) return null;

    return (
        <div className="mt-1 space-y-0.5 text-xs text-[#706f6c] dark:text-[#A1A09A]">
            {person.email && <div>{person.email}</div>}
            {person.phone && <div>{person.phone}</div>}
        </div>
    );
}

function TimelineItem({ label, at }: { label: string; at: string | null }) {
    const done = !!at;
    return (
        <li className="relative">
            <span
                className={`absolute -left-[1.4rem] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border ${
                    done
                        ? 'border-[#f53003] bg-[#f53003] dark:border-[#FF4433] dark:bg-[#FF4433]'
                        : 'border-[#e3e3e0] bg-[#FDFDFC] dark:border-[#3E3E3A] dark:bg-[#0a0a0a]'
                }`}
            />
            <div className="flex items-center justify-between gap-3 text-sm">
                <span className={done ? 'font-medium' : 'text-[#706f6c] dark:text-[#A1A09A]'}>
                    {label}
                </span>
                <span className="text-xs text-[#706f6c] dark:text-[#A1A09A]">
                    {done ? new Date(at!).toLocaleString() : '—'}
                </span>
            </div>
        </li>
    );
}
