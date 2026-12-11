import { router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

type Props = { uuid: string; open: boolean; removed?: boolean };

export function JobActions({ uuid, open, removed = false }: Props) {
    const run = (action: string, question: string) => {
        if (confirm(question)) {
            router.post(`/admin/jobs/${uuid}/${action}`);
        }
    };

    return (
        <div className="flex flex-wrap gap-2">
            {open && !removed && (
                <Button size="xs" variant="outline" onClick={() => run('cancel', 'Cancel this job?')}>Cancel job</Button>
            )}
            <Button size="xs" variant="outline" onClick={() => run(removed ? 'restore' : 'remove', removed ? 'Restore this job?' : 'Hide this job? You can restore it later.')}>
                {removed ? 'Restore' : 'Remove'}
            </Button>
            <Button size="xs" variant="destructive" onClick={() => run('destroy', 'Permanently delete this job and its applications? This cannot be undone.')}>
                Force delete
            </Button>
        </div>
    );
}
