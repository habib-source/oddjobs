import { Link, usePage } from '@inertiajs/react';
import {
    BarChart3,
    BookOpen,
    Briefcase,
    FileText,
    FolderGit2,
    LayoutGrid,
    Users,
} from 'lucide-react';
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
    { title: 'Dashboard', href: dashboard(), icon: LayoutGrid },
    { title: 'Browse jobs', href: '/oddjobs', icon: BookOpen },
];

const postJobItem: NavItem = {
    title: 'Post a job',
    href: '/oddjobs/create',
    icon: FolderGit2,
};

const adminNavItems: NavItem[] = [
    { title: 'Overview', href: '/admin/overview', icon: BarChart3 },
    { title: 'Jobs', href: '/admin/jobs', icon: Briefcase },
    { title: 'Applications', href: '/admin/applications', icon: FileText },
    { title: 'Users', href: '/admin/users', icon: Users },
];

export function AppSidebar() {
    const { auth } = usePage().props;
    const role = auth.user?.role;
    const isAdmin = role === 'admin';

    const items: NavItem[] = isAdmin
        ? adminNavItems
        : [
              ...mainNavItems,
              ...(role === 'client' || role === 'both' ? [postJobItem] : []),
          ];

    return (
        <Sidebar collapsible="icon" variant="inset" className="group">
            <SidebarHeader>
                <Link
                    href={isAdmin ? '/admin/overview' : dashboard()}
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
