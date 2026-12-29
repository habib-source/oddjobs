import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { appStatusVariant } from '@/lib/status-styles';
import type { MyApplication } from '@/types';

type Props = {
    application: MyApplication;
    onWithdraw: () => void;
};

export function MyApplicationStatus({ application, onWithdraw }: Props) {
    return (
        <>
            <Badge
                variant="outline"
                className={`justify-center py-1.5 ${appStatusVariant[application.status].className}`}
            >
                Your application: {appStatusVariant[application.status].label}
            </Badge>
            {application.status === 'pending' && (
                <Button variant="outline" onClick={onWithdraw}>
                    Withdraw application
                </Button>
            )}
        </>
    );
}
