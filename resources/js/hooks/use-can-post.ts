import { usePage } from '@inertiajs/react';

/** True for signed-in client and "both" accounts. */
export function useCanPost() {
    const role = usePage().props.auth.user?.role;

    return role === 'client' || role === 'both';
}
