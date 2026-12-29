import { Link, usePage } from '@inertiajs/react';
import { ApplyDialog } from '@/components/oddjobs/show/apply-dialog';
import { MyApplicationStatus } from '@/components/oddjobs/show/my-application-status';
import { OwnerActions } from '@/components/oddjobs/show/owner-actions';
import { StatusNotes } from '@/components/oddjobs/show/status-notes';
import { buttonVariants } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { useJobActions } from '@/hooks/use-job-actions';
import { payLabel } from '@/lib/format';
import { login } from '@/routes';
import type { JobDetail, MyApplication } from '@/types';

type Props = {
    oddJob: JobDetail;
    myApplication: MyApplication | null;
    isOwner: boolean;
    isWorker: boolean;
    roleCanApply: boolean;
    canCancel: boolean;
    hasApplications: boolean;
    actions: ReturnType<typeof useJobActions>;
};

export function PayCard({
    oddJob,
    myApplication,
    isOwner,
    isWorker,
    roleCanApply,
    canCancel,
    hasApplications,
    actions,
}: Props) {
    const { auth } = usePage().props;
    const canApply =
        !!auth.user &&
        roleCanApply &&
        !isOwner &&
        !myApplication &&
        oddJob.status === 'open';

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Pay</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold tracking-tight text-[#f53003] dark:text-[#FF4433]">
                    {payLabel(oddJob.pay_amount, oddJob.pay_method ?? 'cash')}
                </div>
                <div className="mt-1 text-xs tracking-wider text-[#706f6c] uppercase dark:text-[#A1A09A]">
                    {oddJob.pay_method?.replace('_', ' ')}
                </div>
            </CardContent>
            <Separator />
            <CardFooter className="flex flex-col items-stretch gap-2 pt-4">
                {!auth.user && (
                    <Link href={login()} className={buttonVariants({})}>
                        Log in to apply
                    </Link>
                )}
                <OwnerActions
                    oddJob={oddJob}
                    isOwner={isOwner}
                    canCancel={canCancel}
                    hasApplications={hasApplications}
                    actions={actions}
                />
                {canApply && <ApplyDialog oddJob={oddJob} />}
                {myApplication && (
                    <MyApplicationStatus
                        application={myApplication}
                        onWithdraw={actions.withdraw}
                    />
                )}
                <StatusNotes
                    oddJob={oddJob}
                    isOwner={isOwner}
                    isWorker={isWorker}
                    canApply={canApply}
                    roleCanApply={roleCanApply}
                    hasApplied={!!myApplication}
                />
            </CardFooter>
        </Card>
    );
}
