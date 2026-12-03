import { usePage } from '@inertiajs/react';

import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    const { name } = usePage().props;

    return (
        <>
            <div className="flex size-12 shrink-0 items-center justify-center rounded-md text-sidebar-primary-foreground group-data-[collapsible=icon]:size-9">
                <AppLogoIcon className="size-12 fill-current text-black dark:text-white group-data-[collapsible=icon]:size-9" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm group-data-[collapsible=icon]:hidden">
                <span className="mb-0.5 truncate leading-tight font-semibold">
                    {name}
                </span>
            </div>
        </>
    );
}
