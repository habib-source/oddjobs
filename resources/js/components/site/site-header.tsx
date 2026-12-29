import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

export function SiteHeader({ children }: { children: ReactNode }) {
    return (
        <header className="sticky top-0 z-20 border-b border-[#19140035] bg-[#FDFDFC]/85 backdrop-blur-md dark:border-[#3E3E3A] dark:bg-[#0a0a0a]/85">
            <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
                <Link href="/" className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f53003] text-sm font-bold text-white dark:bg-[#FF4433]">
                        銀
                    </span>
                    <span className="flex flex-col leading-tight">
                        <span className="text-sm font-semibold tracking-wide">
                            Gin-chan&apos;s Odd Jobs
                        </span>
                        <span className="text-[11px] text-[#706f6c] dark:text-[#A1A09A]">
                            万事屋 · Yorozuya Job Board
                        </span>
                    </span>
                </Link>

                <div className="flex items-center gap-2 text-sm">
                    {children}
                </div>
            </nav>
        </header>
    );
}
