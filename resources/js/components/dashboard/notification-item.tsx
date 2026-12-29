import { router } from '@inertiajs/react';
import type { DashboardNotification } from '@/types';

export function NotificationItem({
    notification,
}: {
    notification: DashboardNotification;
}) {
    const { id, message, read } = notification;

    return (
        <li className="py-3">
            <button
                type="button"
                className={`flex w-full items-center gap-2 text-left text-sm hover:underline ${read ? 'text-muted-foreground' : 'font-semibold'}`}
                onClick={() => router.post(`/notifications/${id}/read`)}
            >
                {!read && (
                    <span className="size-2 shrink-0 rounded-full bg-[#f53003]">
                        <span className="sr-only">Unread</span>
                    </span>
                )}
                {message}
            </button>
        </li>
    );
}
