import { Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';

export function WelcomeNav() {
    const { auth } = usePage().props;

    return (
        <>
            {auth.user ? (
                <Link
                    href={dashboard()}
                    className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]"
                >
                    Dashboard
                </Link>
            ) : (
                <>
                    <Link
                        href={login()}
                        className="inline-block rounded-sm border border-transparent px-5 py-1.5 hover:border-[#19140035] dark:hover:border-[#3E3E3A]"
                    >
                        Log in
                    </Link>
                    <Link
                        href={register()}
                        className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]"
                    >
                        Register
                    </Link>
                </>
            )}
        </>
    );
}
