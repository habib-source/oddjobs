import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { JobProgress } from '@/components/dashboard/job-progress';
import type { JobRow } from '@/types';

export function JobList({ rows, empty }: { rows: JobRow[]; empty: ReactNode }) {
    if (rows.length === 0) {
        return <p className="py-3 text-sm text-muted-foreground">{empty}</p>;
    }

    return (
        <ul className="divide-y">
            {rows.map(({ key, job, note }) => (
                <li
                    key={key}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                    <div>
                        <Link
                            href={`/oddjobs/${job.uuid}`}
                            className="text-sm font-medium hover:underline"
                        >
                            {job.title}
                        </Link>
                        {note && (
                            <p className="text-xs text-muted-foreground">
                                {note}
                            </p>
                        )}
                    </div>
                    <JobProgress job={job} />
                </li>
            ))}
        </ul>
    );
}
