import { ApplicationItem } from '@/components/oddjobs/show/application-item';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import type { JobApplication } from '@/types';

type Props = {
    applications: JobApplication[];
    jobOpen: boolean;
    onAccept: (uuid: string) => void;
    onReject: (uuid: string) => void;
};

export function ApplicationsCard({
    applications,
    jobOpen,
    onAccept,
    onReject,
}: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">
                    Applications ({applications.length})
                </CardTitle>
                <CardDescription>
                    Accept one to move the job to <em>in progress</em>. Everyone
                    else is auto-rejected.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {applications.length === 0 ? (
                    <p className="py-6 text-center text-sm text-[#706f6c] dark:text-[#A1A09A]">
                        No applications yet. Gin-san will show up eventually.
                    </p>
                ) : (
                    <ul className="divide-y divide-[#e3e3e0] dark:divide-[#3E3E3A]">
                        {applications.map((application) => (
                            <ApplicationItem
                                key={application.uuid}
                                application={application}
                                jobOpen={jobOpen}
                                onAccept={onAccept}
                                onReject={onReject}
                            />
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    );
}
