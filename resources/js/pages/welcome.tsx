import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login } from '@/routes';
/* @chisel-registration */
import { register } from '@/routes';
/* @end-chisel-registration */

type FeaturedJob = {
    uuid: string;
    title: string;
    client: string;
    pay: number;
    tag: string | null;
    desc: string;
    url: string;
};

type BoardJob = {
    uuid: string;
    title: string;
    pay: number;
    pay_method: string;
};

type Stats = {
    completed: number;
    workers: number;
    open: number;
};

type Props = {
    featuredJobs?: FeaturedJob[];
    boardJobs?: BoardJob[];
    stats?: Stats;
};

const steps = [
    { n: '01', title: 'Post the weird thing', body: 'Describe the problem that needs doing. Be specific. “Something is wrong” is not a job listing.' },
    { n: '02', title: 'Get matched',          body: 'Our algorithm — Gin-san with a newspaper — assigns the laziest available freelancer. Usually him.' },
    { n: '03', title: 'Pay up (eventually)',  body: 'Cash, snacks, or a heartfelt thank-you. We accept all three. Mostly the third one.' },
];

const payLabel = (amount: number, method: string): string => {
    if (method === 'snacks') return `¥${amount.toLocaleString()} worth of snacks`;
    if (method === 'promise') return 'Promise (probably)';
    return `¥${amount.toLocaleString()}`;
};

export default function Welcome({
    featuredJobs = [],
    boardJobs = [],
    stats = { completed: 0, workers: 0, open: 0 },
}: Props) {
    const { auth } = usePage().props as any;
    // Guests sign up; clients/both post; worker-only accounts are sent to settings instead of a 403.
    const canPost = ['client', 'both'].includes(auth.user?.role);
    const postHref = !auth.user ? register() : canPost ? '/oddjobs/create' : '/settings/profile';

    return (
        <>
            <Head title="Gin-chan's Odd Jobs — Yorozuya Job Board" />
            <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                <header className="sticky top-0 z-20 border-b border-[#19140035] bg-[#FDFDFC]/85 backdrop-blur-md dark:border-[#3E3E3A] dark:bg-[#0a0a0a]/85">
                    <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
                        <Link href="/" className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f53003] text-sm font-bold text-white dark:bg-[#FF4433]">銀</span>
                            <span className="flex flex-col leading-tight">
                                <span className="text-sm font-semibold tracking-wide">Gin-chan&apos;s Odd Jobs</span>
                                <span className="text-[11px] text-[#706f6c] dark:text-[#A1A09A]">万事屋 · Yorozuya Job Board</span>
                            </span>
                        </Link>

                        <div className="flex items-center gap-2 text-sm">
                            {auth.user ? (
                                <Link href={dashboard()} className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]">
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link href={login()} className="inline-block rounded-sm border border-transparent px-5 py-1.5 hover:border-[#19140035] dark:hover:border-[#3E3E3A]">
                                        Log in
                                    </Link>
                                    {/* @chisel-registration */}
                                    <Link href={register()} className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]">
                                        Register
                                    </Link>
                                    {/* @end-chisel-registration */}
                                </>
                            )}
                        </div>
                    </nav>
                </header>

                <main>
                    <section className="mx-auto w-full max-w-6xl px-6 pt-16 pb-14 lg:pt-24">
                        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
                            <div>
                                <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#19140035] px-3 py-1 text-xs text-[#706f6c] dark:border-[#3E3E3A] dark:text-[#A1A09A]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#f53003] dark:bg-[#FF4433]" />
                                    Now hiring: anyone with a pulse and a wooden sword
                                </p>

                                <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                                    Odd jobs. Odd people.<br />
                                    <span className="text-[#f53003] dark:text-[#FF4433]">Perfectly normal results.</span>
                                </h1>

                                <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#706f6c] dark:text-[#A1A09A]">
                                    Welcome to Gin-chan&apos;s Odd Jobs — the galaxy&apos;s least reputable, most reliable job board. Post a gig, pick up a gig, and get paid in cash, snacks, or vaguely worded promises.
                                </p>

                                <div className="mt-8 flex flex-wrap gap-3">
                                    <Link href="/oddjobs" className="inline-flex items-center justify-center rounded-sm border border-black bg-[#1b1b18] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-black dark:border-[#eeeeec] dark:bg-[#eeeeec] dark:text-[#1C1C1A] dark:hover:bg-white">
                                        Browse odd jobs
                                    </Link>
                                    <Link href={postHref} className="inline-flex items-center justify-center rounded-sm border border-[#19140035] px-6 py-2.5 text-sm font-medium transition hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]">
                                        Post a job
                                    </Link>
                                </div>

                                <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-[#e3e3e0] pt-6 dark:border-[#3E3E3A]">
                                    <div>
                                        <dt className="text-[11px] uppercase tracking-wider text-[#706f6c] dark:text-[#A1A09A]">Jobs done</dt>
                                        <dd className="mt-1 text-2xl font-semibold">{stats.completed.toLocaleString()}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-[11px] uppercase tracking-wider text-[#706f6c] dark:text-[#A1A09A]">Full-time staff</dt>
                                        <dd className="mt-1 text-2xl font-semibold">{stats.workers}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-[11px] uppercase tracking-wider text-[#706f6c] dark:text-[#A1A09A]">Open gigs</dt>
                                        <dd className="mt-1 text-2xl font-semibold">{stats.open}</dd>
                                    </div>
                                </dl>
                            </div>

                            <aside className="rounded-xl border border-[#19140035] bg-white p-6 dark:border-[#3E3E3A] dark:bg-[#161615]">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-sm font-semibold">Today&apos;s board</h2>
                                    <span className="rounded-full bg-[#f53003]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#f53003] dark:bg-[#FF4433]/15 dark:text-[#FF4433]">Live</span>
                                </div>

                                {boardJobs.length === 0 ? (
                                    <p className="mt-4 text-xs leading-5 text-[#706f6c] dark:text-[#A1A09A]">
                                        Board is empty. Gin-san is asleep.
                                    </p>
                                ) : (
                                    <ul className="mt-4 divide-y divide-[#e3e3e0] text-sm dark:divide-[#3E3E3A]">
                                        {boardJobs.map((item) => (
                                            <li key={item.uuid} className="flex items-center justify-between gap-4 py-3">
                                                <Link href={`/oddjobs/${item.uuid}`} className="truncate hover:text-[#f53003] dark:hover:text-[#FF4433]">
                                                    {item.title}
                                                </Link>
                                                <span className="shrink-0 font-medium text-[#f53003] dark:text-[#FF4433]">
                                                    {payLabel(item.pay, item.pay_method)}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <p className="mt-4 text-xs leading-5 text-[#706f6c] dark:text-[#A1A09A]">
                                    Updated whenever Gin-san remembers to check his phone. Which is never.
                                </p>
                            </aside>
                        </div>
                    </section>

                    <section className="border-y border-[#e3e3e0] bg-white/60 py-16 dark:border-[#3E3E3A] dark:bg-[#111110]/60">
                        <div className="mx-auto w-full max-w-6xl px-6">
                            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                                <div>
                                    <h2 className="text-2xl font-semibold tracking-tight">Fresh off the noticeboard</h2>
                                    <p className="mt-1 text-sm text-[#706f6c] dark:text-[#A1A09A]">Hand-picked by Gin-san. Literally — he tore them off a wall.</p>
                                </div>
                                <Link href="/oddjobs" className="text-sm font-medium text-[#f53003] underline underline-offset-4 dark:text-[#FF4433]">
                                    See all jobs
                                </Link>
                            </div>

                            {featuredJobs.length === 0 ? (
                                <p className="rounded-lg border border-dashed border-[#19140035] p-8 text-center text-sm text-[#706f6c] dark:border-[#3E3E3A] dark:text-[#A1A09A]">
                                    No open odd jobs yet. Be the first to post one.
                                </p>
                            ) : (
                                <div className="grid gap-4 sm:grid-cols-2">
                                    {featuredJobs.map((job) => (
                                        <article key={job.uuid} className="flex flex-col gap-3 rounded-lg border border-[#19140035] bg-[#FDFDFC] p-6 transition hover:border-[#f53003] dark:border-[#3E3E3A] dark:bg-[#161615] dark:hover:border-[#FF4433]">
                                            <div className="flex items-start justify-between gap-4">
                                                <h3 className="text-base font-semibold leading-snug">
                                                    <Link href={job.url} className="hover:underline">
                                                        {job.title}
                                                    </Link>
                                                </h3>
                                                {job.tag && (
                                                    <span className="shrink-0 rounded-full border border-[#19140035] px-2.5 py-0.5 text-[11px] uppercase tracking-wide text-[#706f6c] dark:border-[#3E3E3A] dark:text-[#A1A09A]">
                                                        {job.tag}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm leading-6 text-[#706f6c] dark:text-[#A1A09A]">{job.desc}</p>
                                            <div className="mt-auto flex items-center justify-between border-t border-[#e3e3e0] pt-3 text-sm dark:border-[#3E3E3A]">
                                                <span className="text-[#706f6c] dark:text-[#A1A09A]">{job.client}</span>
                                                <span className="font-semibold text-[#f53003] dark:text-[#FF4433]">¥{job.pay.toLocaleString()}</span>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </div>
                    </section>

                    <section className="mx-auto w-full max-w-6xl px-6 py-16">
                        <h2 className="text-2xl font-semibold tracking-tight">How the Yorozuya does business</h2>
                        <p className="mt-1 text-sm text-[#706f6c] dark:text-[#A1A09A]">Three steps. Zero professionalism.</p>
                        <div className="mt-8 grid gap-6 sm:grid-cols-3">
                            {steps.map((step) => (
                                <div key={step.n} className="rounded-lg border border-[#19140035] p-6 dark:border-[#3E3E3A]">
                                    <span className="text-xs font-semibold tracking-widest text-[#f53003] dark:text-[#FF4433]">{step.n}</span>
                                    <h3 className="mt-3 text-base font-semibold">{step.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-[#706f6c] dark:text-[#A1A09A]">{step.body}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mx-auto w-full max-w-6xl px-6 pb-20">
                        <div className="rounded-xl border border-[#19140035] bg-[#fff2f2] p-8 text-center dark:border-[#3E3E3A] dark:bg-[#1D0002] lg:p-12">
                            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Got a problem nobody else will touch?</h2>
                            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#706f6c] dark:text-[#A1A09A]">
                                Good. That&apos;s our specialty. Post it on the board and a suspiciously silver-haired man will show up eventually.
                            </p>
                            <div className="mt-8 flex flex-wrap justify-center gap-3">
                                <Link href={postHref} className="inline-flex items-center justify-center rounded-sm border border-black bg-[#1b1b18] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-black dark:border-[#eeeeec] dark:bg-[#eeeeec] dark:text-[#1C1C1A] dark:hover:bg-white">
                                    Post a job
                                </Link>
                                <Link href="/oddjobs" className="inline-flex items-center justify-center rounded-sm border border-[#19140035] bg-white/70 px-6 py-2.5 text-sm font-medium transition hover:border-[#1915014a] dark:border-[#3E3E3A] dark:bg-transparent dark:hover:border-[#62605b]">
                                    Apply for jobs
                                </Link>
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="border-t border-[#e3e3e0] dark:border-[#3E3E3A]">
                    <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-[#706f6c] dark:text-[#A1A09A] sm:flex-row">
                        <p>© {new Date().getFullYear()} Yorozuya Gin-chan. We do anything for money.</p>
                        <p>Kabuki District, Edo · Open 24/7 (when Gin-san is awake)</p>
                    </div>
                </footer>
            </div>
        </>
    );
}
