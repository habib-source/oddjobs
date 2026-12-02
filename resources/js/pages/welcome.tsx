import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login } from '@/routes';
import AppLogoIcon from '@/components/app-logo-icon';
/* @chisel-registration */
import { register } from '@/routes';
/* @end-chisel-registration */

const featuredJobs = [
    {
        title: 'Alien Pest Extermination',
        client: 'Otose — Snack Otose',
        pay: '¥30,000',
        tag: 'Dangerous',
        desc: 'Something is living in the storeroom. It has opinions. Bring a wooden sword and no questions.',
    },
    {
        title: 'Bodyguard for a "Normal" Delivery',
        client: 'Shinpachi Shimura',
        pay: '¥5,000',
        tag: 'Escort',
        desc: 'Just walk across Kabuki District. Do not make eye contact with the gorilla. Do not ask about the box.',
    },
    {
        title: 'Locate a Missing Parfait',
        client: 'Kagura',
        pay: '¥1,200 + snacks',
        tag: 'Investigation',
        desc: 'It was right here. Then it was not. Prime suspect: a very hungry someone. (It was Kagura.)',
    },
    {
        title: 'Cover a Host Club Shift',
        client: 'Cabaret Club — Kabuki District',
        pay: '¥12,000',
        tag: 'Odd job',
        desc: 'You must be able to smile for six hours. You are not allowed to outshine the Silver Soul.',
    },
];

const boardItems = [
    { label: 'Find a cat', pay: '¥500' },
    { label: 'Find a different cat', pay: '¥500' },
    { label: 'Pretend to be someone’s fiancé', pay: '¥8,000' },
    { label: 'Eat 40 bowls of tempura soba', pay: 'Free (Kagura)' },
];

const steps = [
    {
        n: '01',
        title: 'Post the weird thing',
        body: 'Describe the problem that needs doing. Be specific. "Something is wrong" is not a job listing.',
    },
    {
        n: '02',
        title: 'Get matched',
        body: 'Our algorithm — Gin-san with a newspaper — assigns the laziest available freelancer. Usually him.',
    },
    {
        n: '03',
        title: 'Pay up (eventually)',
        body: 'Cash, snacks, or a heartfelt thank-you. We accept all three. Mostly the third one.',
    },
];

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Gin-chan's Odd Jobs — Yorozuya Job Board" />
            <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                {/* Header */}
                <header className="sticky top-0 z-20 border-b border-[#19140035] bg-[#FDFDFC]/85 backdrop-blur-md dark:border-[#3E3E3A] dark:bg-[#0a0a0a]/85">
                    <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="mb-1 flex h-10 w-16 items-center justify-center rounded-md">
                                <AppLogoIcon className="text-black dark:text-white" />
                            </div>
                            <span className="flex flex-col leading-tight">
                                <span className="text-sm font-semibold tracking-wide">
                                    Gin-chan&apos;s Odd Jobs
                                </span>
                                <span className="text-[11px] text-[#706f6c] dark:text-[#A1A09A]">
                                    万事屋 · Yorozuya Job Board
                                </span>
                            </span>
                        </Link>

                        <div className="flex items-center gap-2 text-sm">
                            {auth.user ? (
                                <Link
                                    href={dashboard()}
                                    className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={login()}
                                        className="inline-block rounded-sm border border-transparent px-5 py-1.5 text-sm leading-normal hover:border-[#19140035] dark:hover:border-[#3E3E3A]"
                                    >
                                        Log in
                                    </Link>
                                    {/* @chisel-registration */}
                                    <Link
                                        href={register()}
                                        className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]"
                                    >
                                        Register
                                    </Link>
                                    {/* @end-chisel-registration */}
                                </>
                            )}
                        </div>
                    </nav>
                </header>

                <main>
                    {/* Hero */}
                    <section className="mx-auto w-full max-w-6xl px-6 pt-16 pb-14 lg:pt-24">
                        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
                            <div>
                                <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#19140035] px-3 py-1 text-xs text-[#706f6c] dark:border-[#3E3E3A] dark:text-[#A1A09A]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#f53003] dark:bg-[#FF4433]" />
                                    Now hiring: anyone with a pulse and a wooden
                                    sword
                                </p>

                                <h1 className="text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">
                                    Odd jobs. Odd people.
                                    <br />
                                    <span className="text-[#f53003] dark:text-[#FF4433]">
                                        Perfectly normal results.
                                    </span>
                                </h1>

                                <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#706f6c] dark:text-[#A1A09A]">
                                    Welcome to Gin-chan&apos;s Odd Jobs — the
                                    galaxy&apos;s least reputable, most reliable
                                    job board. Post a gig, pick up a gig, and
                                    get paid in cash, snacks, or vaguely worded
                                    promises.
                                </p>

                                <div className="mt-8 flex flex-wrap gap-3">
                                    <a
                                        href="#jobs"
                                        className="inline-flex items-center justify-center rounded-sm border border-black bg-[#1b1b18] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-black dark:border-[#eeeeec] dark:bg-[#eeeeec] dark:text-[#1C1C1A] dark:hover:bg-white"
                                    >
                                        Browse odd jobs
                                    </a>
                                    <a
                                        href="#post"
                                        className="inline-flex items-center justify-center rounded-sm border border-[#19140035] px-6 py-2.5 text-sm font-medium transition hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]"
                                    >
                                        Post a job
                                    </a>
                                </div>

                                <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-[#e3e3e0] pt-6 dark:border-[#3E3E3A]">
                                    <div>
                                        <dt className="text-[11px] tracking-wider text-[#706f6c] uppercase dark:text-[#A1A09A]">
                                            Jobs done
                                        </dt>
                                        <dd className="mt-1 text-2xl font-semibold">
                                            12,847
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-[11px] tracking-wider text-[#706f6c] uppercase dark:text-[#A1A09A]">
                                            Full-time staff
                                        </dt>
                                        <dd className="mt-1 text-2xl font-semibold">
                                            3
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-[11px] tracking-wider text-[#706f6c] uppercase dark:text-[#A1A09A]">
                                            Unpaid invoices
                                        </dt>
                                        <dd className="mt-1 text-2xl font-semibold">
                                            ∞
                                        </dd>
                                    </div>
                                </dl>
                            </div>

                            {/* Today's board */}
                            <aside className="rounded-xl border border-[#19140035] bg-white p-6 dark:border-[#3E3E3A] dark:bg-[#161615]">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-sm font-semibold">
                                        Today&apos;s board
                                    </h2>
                                    <span className="rounded-full bg-[#f53003]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#f53003] dark:bg-[#FF4433]/15 dark:text-[#FF4433]">
                                        Live
                                    </span>
                                </div>

                                <ul className="mt-4 divide-y divide-[#e3e3e0] text-sm dark:divide-[#3E3E3A]">
                                    {boardItems.map((item) => (
                                        <li
                                            key={item.label}
                                            className="flex items-center justify-between gap-4 py-3"
                                        >
                                            <span>{item.label}</span>
                                            <span className="shrink-0 font-medium text-[#f53003] dark:text-[#FF4433]">
                                                {item.pay}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <p className="mt-4 text-xs leading-5 text-[#706f6c] dark:text-[#A1A09A]">
                                    Updated whenever Gin-san remembers to check
                                    his phone. Which is never.
                                </p>
                            </aside>
                        </div>
                    </section>

                    {/* Featured jobs */}
                    <section
                        id="jobs"
                        className="border-y border-[#e3e3e0] bg-white/60 py-16 dark:border-[#3E3E3A] dark:bg-[#111110]/60"
                    >
                        <div className="mx-auto w-full max-w-6xl px-6">
                            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                                <div>
                                    <h2 className="text-2xl font-semibold tracking-tight">
                                        Fresh off the noticeboard
                                    </h2>
                                    <p className="mt-1 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                        Hand-picked by Gin-san. Literally — he
                                        tore them off a wall.
                                    </p>
                                </div>
                                <a
                                    href="#post"
                                    className="text-sm font-medium text-[#f53003] underline underline-offset-4 dark:text-[#FF4433]"
                                >
                                    See all jobs
                                </a>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                {featuredJobs.map((job) => (
                                    <article
                                        key={job.title}
                                        className="flex flex-col gap-3 rounded-lg border border-[#19140035] bg-[#FDFDFC] p-6 transition hover:border-[#f53003] dark:border-[#3E3E3A] dark:bg-[#161615] dark:hover:border-[#FF4433]"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <h3 className="text-base leading-snug font-semibold">
                                                {job.title}
                                            </h3>
                                            <span className="shrink-0 rounded-full border border-[#19140035] px-2.5 py-0.5 text-[11px] tracking-wide text-[#706f6c] uppercase dark:border-[#3E3E3A] dark:text-[#A1A09A]">
                                                {job.tag}
                                            </span>
                                        </div>

                                        <p className="text-sm leading-6 text-[#706f6c] dark:text-[#A1A09A]">
                                            {job.desc}
                                        </p>

                                        <div className="mt-auto flex items-center justify-between border-t border-[#e3e3e0] pt-3 text-sm dark:border-[#3E3E3A]">
                                            <span className="text-[#706f6c] dark:text-[#A1A09A]">
                                                {job.client}
                                            </span>
                                            <span className="font-semibold text-[#f53003] dark:text-[#FF4433]">
                                                {job.pay}
                                            </span>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* How it works */}
                    <section className="mx-auto w-full max-w-6xl px-6 py-16">
                        <h2 className="text-2xl font-semibold tracking-tight">
                            How the Yorozuya does business
                        </h2>
                        <p className="mt-1 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                            Three steps. Zero professionalism.
                        </p>

                        <div className="mt-8 grid gap-6 sm:grid-cols-3">
                            {steps.map((step) => (
                                <div
                                    key={step.n}
                                    className="rounded-lg border border-[#19140035] p-6 dark:border-[#3E3E3A]"
                                >
                                    <span className="text-xs font-semibold tracking-widest text-[#f53003] dark:text-[#FF4433]">
                                        {step.n}
                                    </span>
                                    <h3 className="mt-3 text-base font-semibold">
                                        {step.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-[#706f6c] dark:text-[#A1A09A]">
                                        {step.body}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Post a job CTA */}
                    <section
                        id="post"
                        className="mx-auto w-full max-w-6xl px-6 pb-20"
                    >
                        <div className="rounded-xl border border-[#19140035] bg-[#fff2f2] p-8 text-center lg:p-12 dark:border-[#3E3E3A] dark:bg-[#1D0002]">
                            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                                Got a problem nobody else will touch?
                            </h2>
                            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#706f6c] dark:text-[#A1A09A]">
                                Good. That&apos;s our specialty. Post it on the
                                board and a suspiciously silver-haired man will
                                show up eventually.
                            </p>
                            <div className="mt-8 flex flex-wrap justify-center gap-3">
                                <Link
                                    href={auth.user ? dashboard() : register()}
                                    className="inline-flex items-center justify-center rounded-sm border border-black bg-[#1b1b18] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-black dark:border-[#eeeeec] dark:bg-[#eeeeec] dark:text-[#1C1C1A] dark:hover:bg-white"
                                >
                                    Post a job
                                </Link>
                                <Link
                                    href={auth.user ? dashboard() : login()}
                                    className="inline-flex items-center justify-center rounded-sm border border-[#19140035] bg-white/70 px-6 py-2.5 text-sm font-medium transition hover:border-[#1915014a] dark:border-[#3E3E3A] dark:bg-transparent dark:hover:border-[#62605b]"
                                >
                                    Apply for jobs
                                </Link>
                            </div>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="border-t border-[#e3e3e0] dark:border-[#3E3E3A]">
                    <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-[#706f6c] sm:flex-row dark:text-[#A1A09A]">
                        <p>
                            © {new Date().getFullYear()} Yorozuya Gin-chan. We
                            do anything for money.
                        </p>
                        <p>
                            Kabuki District, Edo · Open 24/7 (when Gin-san is
                            awake)
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
