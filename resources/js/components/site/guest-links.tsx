import { Link } from '@inertiajs/react';
import { buttonVariants } from '@/components/ui/button';
import { login, register } from '@/routes';

export function GuestLinks() {
    return (
        <>
            <Link
                href={login()}
                className={buttonVariants({ variant: 'ghost', size: 'sm' })}
            >
                Log in
            </Link>
            <Link
                href={register()}
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
                Register
            </Link>
        </>
    );
}
