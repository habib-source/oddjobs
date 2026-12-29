import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { initials, timeAgo } from '@/lib/format';
import { appStatusVariant } from '@/lib/status-styles';
import type { JobApplication } from '@/types';

type Props = {
    application: JobApplication;
    jobOpen: boolean;
    onAccept: (uuid: string) => void;
    onReject: (uuid: string) => void;
};

export function ApplicationItem({
    application,
    jobOpen,
    onAccept,
    onReject,
}: Props) {
    return (
        <li className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 gap-3">
                <Avatar className="h-9 w-9 shrink-0">
                    <AvatarFallback>
                        {initials(application.user.name)}
                    </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-medium">
                            {application.user.name}
                        </span>
                        {application.user.username && (
                            <span className="text-xs text-[#706f6c] dark:text-[#A1A09A]">
                                @{application.user.username}
                            </span>
                        )}
                        <Badge
                            variant="outline"
                            className={
                                appStatusVariant[application.status].className
                            }
                        >
                            {appStatusVariant[application.status].label}
                        </Badge>
                    </div>
                    <p className="mt-1 text-sm whitespace-pre-line text-[#706f6c] dark:text-[#A1A09A]">
                        {application.message}
                    </p>
                    {application.proposed_pay !== null && (
                        <p className="mt-1 text-xs text-[#706f6c] dark:text-[#A1A09A]">
                            Proposed: ¥
                            {application.proposed_pay.toLocaleString()}
                        </p>
                    )}
                    <p className="mt-1 text-[11px] text-[#706f6c] dark:text-[#A1A09A]">
                        Applied {timeAgo(application.created_at)}
                    </p>
                </div>
            </div>
            {application.status === 'pending' && jobOpen && (
                <div className="flex shrink-0 gap-2">
                    <Button
                        size="sm"
                        onClick={() => onAccept(application.uuid)}
                    >
                        Accept
                    </Button>
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onReject(application.uuid)}
                    >
                        Reject
                    </Button>
                </div>
            )}
        </li>
    );
}
