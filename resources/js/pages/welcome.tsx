import { Head, usePage } from '@inertiajs/react';
import { SiteHeader } from '@/components/site/site-header';
import { CallToAction } from '@/components/welcome/call-to-action';
import { FeaturedJobs } from '@/components/welcome/featured-jobs';
import { HeroIntro } from '@/components/welcome/hero-intro';
import { HowItWorks } from '@/components/welcome/how-it-works';
import { TodayBoard } from '@/components/welcome/today-board';
import { WelcomeFooter } from '@/components/welcome/welcome-footer';
import { WelcomeNav } from '@/components/welcome/welcome-nav';
import { useCanPost } from '@/hooks/use-can-post';
import { register } from '@/routes';
import type { BoardJob, FeaturedJob, Stats } from '@/types';

type Props = {
    featuredJobs?: FeaturedJob[];
    boardJobs?: BoardJob[];
    stats?: Stats;
};

export default function Welcome({
    featuredJobs = [],
    boardJobs = [],
    stats = { completed: 0, workers: 0, open: 0 },
}: Props) {
    const { auth } = usePage().props;
    const canPost = useCanPost();
    // Guests sign up; clients/both post; worker-only accounts are sent to settings instead of a 403.
    const postHref = !auth.user
        ? register()
        : canPost
          ? '/oddjobs/create'
          : '/settings/profile';

    return (
        <>
            <Head title="Gin-chan's Odd Jobs — Yorozuya Job Board" />
            <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                <SiteHeader>
                    <WelcomeNav />
                </SiteHeader>

                <main>
                    <section className="mx-auto w-full max-w-6xl px-6 pt-16 pb-14 lg:pt-24">
                        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
                            <HeroIntro stats={stats} postHref={postHref} />
                            <TodayBoard jobs={boardJobs} />
                        </div>
                    </section>
                    <FeaturedJobs jobs={featuredJobs} />
                    <HowItWorks />
                    <CallToAction postHref={postHref} />
                </main>

                <WelcomeFooter />
            </div>
        </>
    );
}
