import { Link, usePage, usePoll } from '@inertiajs/react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    adminNavItems,
    dashboardNavItems,
    platformNavItems,
} from '@/components/sidebar/nav-items';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';

export function AppSidebar() {
    const { auth, unreadNotifications } = usePage().props;
    const role = auth.user?.role;
    const isAdmin = role === 'admin';

    // Keeps the unread count live on every page that shows the sidebar.
    usePoll(15000, { only: ['unreadNotifications'] }, { autoStart: !isAdmin });

    return (
        <Sidebar collapsible="icon" variant="inset" className="group">
            <SidebarHeader>
                <Link
                    href={isAdmin ? '/admin/overview' : dashboard()}
                    prefetch
                    className="flex items-center gap-3 rounded-md p-1 transition-colors group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:p-0 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                    <AppLogo />
                </Link>
            </SidebarHeader>

            <SidebarContent>
                {isAdmin ? (
                    <NavMain label="Admin" items={adminNavItems} />
                ) : (
                    <>
                        <NavMain
                            label="My jobs"
                            items={dashboardNavItems(role, unreadNotifications)}
                        />
                        <NavMain
                            label="Platform"
                            items={platformNavItems(role)}
                        />
                    </>
                )}
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
