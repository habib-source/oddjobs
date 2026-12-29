import {
    BarChart3,
    Bell,
    BookOpen,
    Briefcase,
    ClipboardList,
    FileText,
    FolderGit2,
    Hammer,
    Send,
    Users,
} from 'lucide-react';
import type { NavItem, User } from '@/types';

export const adminNavItems: NavItem[] = [
    { title: 'Overview', href: '/admin/overview', icon: BarChart3 },
    { title: 'Jobs', href: '/admin/jobs', icon: Briefcase },
    { title: 'Applications', href: '/admin/applications', icon: FileText },
    { title: 'Users', href: '/admin/users', icon: Users },
];

const canPost = (role?: User['role']) => role === 'client' || role === 'both';
const canApply = (role?: User['role']) => role === 'worker' || role === 'both';

/** The four dashboard sections, limited to what the role can use. */
export function dashboardNavItems(
    role: User['role'] | undefined,
    unread: number,
): NavItem[] {
    return [
        ...(canPost(role)
            ? [
                  {
                      title: 'Jobs I posted',
                      href: '/dashboard/posted',
                      icon: ClipboardList,
                  },
              ]
            : []),
        ...(canApply(role)
            ? [
                  {
                      title: 'Jobs I applied to',
                      href: '/dashboard/applications',
                      icon: Send,
                  },
                  {
                      title: 'Jobs I’m doing',
                      href: '/dashboard/working',
                      icon: Hammer,
                  },
              ]
            : []),
        {
            title: 'Notifications',
            href: '/dashboard/notifications',
            icon: Bell,
            badge: unread,
            glow: unread > 0,
        },
    ];
}

export function platformNavItems(role: User['role'] | undefined): NavItem[] {
    return [
        { title: 'Browse jobs', href: '/oddjobs', icon: BookOpen },
        ...(canPost(role)
            ? [
                  {
                      title: 'Post a job',
                      href: '/oddjobs/create',
                      icon: FolderGit2,
                  },
              ]
            : []),
    ];
}
