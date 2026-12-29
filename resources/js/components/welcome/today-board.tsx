import { Link } from '@inertiajs/react';
import type { BoardJob } from '@/types';

const payLabel = (amount: number, method: string): string => {
    if (method === 'snacks')
        return `¥${amount.toLocaleString()} worth of snacks`;
    if (method === 'promise') return 'Promise (probably)';
    return `¥${amount.toLocaleString()}`;
};

export function TodayBoard({ jobs }: { jobs: BoardJob[] }) {
    return (
        <aside className="rounded-xl border border-[#19140035] bg-white p-6 dark:border-[#3E3E3A] dark:bg-[#161615]">
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">Today&apos;s board</h2>
                <span className="rounded-full bg-[#f53003]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#f53003] dark:bg-[#FF4433]/15 dark:text-[#FF4433]">
                    Live
                </span>
            </div>

            {jobs.length === 0 ? (
                <p className="mt-4 text-xs leading-5 text-[#706f6c] dark:text-[#A1A09A]">
                    Board is empty. Gin-san is asleep.
                </p>
            ) : (
                <ul className="mt-4 divide-y divide-[#e3e3e0] text-sm dark:divide-[#3E3E3A]">
                    {jobs.map((item) => (
                        <li
                            key={item.uuid}
                            className="flex items-center justify-between gap-4 py-3"
                        >
                            <Link
                                href={`/oddjobs/${item.uuid}`}
                                className="truncate hover:text-[#f53003] dark:hover:text-[#FF4433]"
                            >
                                {item.title}
                            </Link>
                            <span className="shrink-0 font-medium text-[#f53003] dark:text-[#FF4433]">
                                {payLabel(item.pay, item.pay_method)}
                            </span>
                        </li>
                    ))}
                </ul>
            )}

            <p className="mt-4 text-xs leading-5 text-[#706f6c] dark:text-[#A1A09A]">
                Updated whenever Gin-san remembers to check his phone. Which is
                never.
            </p>
        </aside>
    );
}
