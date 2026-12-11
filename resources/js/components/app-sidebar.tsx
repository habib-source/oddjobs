import { Link, usePage } from '@inertiajs/react';
import { BookOpen, FolderGit2, LayoutGrid, Shield } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    { title: 'Browse jobs', href: '/oddjobs', icon: BookOpen },
    { title: 'Post a job', href: '/oddjobs/create', icon: FolderGit2 },
];

export function AppSidebar() {
    const { auth } = usePage().props;
    const items =
        auth.user?.role === 'admin'
            ? [...mainNavItems, { title: 'Admin', href: '/admin', icon: Shield }]
            : mainNavItems;

    return (
        <Sidebar collapsible="icon" variant="inset" className="group">
            <SidebarHeader>
                <Link
                    href={dashboard()}
                    prefetch
                    className="flex items-center gap-3 rounded-md p-1 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:p-0"
                >
                    <AppLogo />
                </Link>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={items} />
            </SidebarContent>

            <SidebarFooter>
                                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
