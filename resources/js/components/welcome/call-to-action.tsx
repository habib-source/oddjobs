import { Link } from '@inertiajs/react';
import type { register } from '@/routes';

export function CallToAction({
    postHref,
}: {
    postHref: string | ReturnType<typeof register>;
}) {
    return (
        <section className="mx-auto w-full max-w-6xl px-6 pb-20">
            <div className="rounded-xl border border-[#19140035] bg-[#fff2f2] p-8 text-center lg:p-12 dark:border-[#3E3E3A] dark:bg-[#1D0002]">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Got a problem nobody else will touch?
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#706f6c] dark:text-[#A1A09A]">
                    Good. That&apos;s our specialty. Post it on the board and a
                    suspiciously silver-haired man will show up eventually.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link
                        href={postHref}
                        className="inline-flex items-center justify-center rounded-sm border border-black bg-[#1b1b18] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-black dark:border-[#eeeeec] dark:bg-[#eeeeec] dark:text-[#1C1C1A] dark:hover:bg-white"
                    >
                        Post a job
                    </Link>
                    <Link
                        href="/oddjobs"
                        className="inline-flex items-center justify-center rounded-sm border border-[#19140035] bg-white/70 px-6 py-2.5 text-sm font-medium transition hover:border-[#1915014a] dark:border-[#3E3E3A] dark:bg-transparent dark:hover:border-[#62605b]"
                    >
                        Apply for jobs
                    </Link>
                </div>
            </div>
        </section>
    );
}
