import { router, usePage, usePoll } from '@inertiajs/react';
import { DashboardSection } from '@/components/dashboard/dashboard-section';
import { NotificationItem } from '@/components/dashboard/notification-item';
import { Button } from '@/components/ui/button';
import type { DashboardNotification } from '@/types';

export default function Notifications({
    notifications,
}: {
    notifications: DashboardNotification[];
}) {
    usePoll(15000);
    const { unreadNotifications } = usePage().props;

    return (
        <DashboardSection
            title="Notifications"
            count={notifications.length}
            action={
                unreadNotifications > 0 && (
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => router.post('/notifications/read-all')}
                    >
                        Mark all as read
                    </Button>
                )
            }
        >
            {notifications.length === 0 ? (
                <p className="py-3 text-sm text-muted-foreground">
                    Nothing new.
                </p>
            ) : (
                <ul className="divide-y">
                    {notifications.map((notification) => (
                        <NotificationItem
                            key={notification.id}
                            notification={notification}
                        />
                    ))}
                </ul>
            )}
        </DashboardSection>
    );
}

Notifications.layout = {
    breadcrumbs: [{ title: 'Notifications', href: '/dashboard/notifications' }],
};
