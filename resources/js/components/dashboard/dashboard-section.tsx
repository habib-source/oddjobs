import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';

type Props = {
    title: string;
    count: number;
    action?: ReactNode;
    children: ReactNode;
};

export function DashboardSection({ title, count, action, children }: Props) {
    return (
        <div className="mx-auto w-full max-w-4xl p-6">
            <Head title={title} />
            <div className="flex items-center justify-between gap-3">
                <h1 className="font-heading text-xl font-semibold">
                    {title}{' '}
                    <span className="text-sm font-normal text-muted-foreground">
                        ({count})
                    </span>
                </h1>
                {action}
            </div>
            {children}
        </div>
    );
}
