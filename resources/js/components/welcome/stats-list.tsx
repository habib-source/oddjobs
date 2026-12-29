import type { Stats } from '@/types';

export function StatsList({ stats }: { stats: Stats }) {
    return (
        <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-[#e3e3e0] pt-6 dark:border-[#3E3E3A]">
            <div>
                <dt className="text-[11px] tracking-wider text-[#706f6c] uppercase dark:text-[#A1A09A]">
                    Jobs done
                </dt>
                <dd className="mt-1 text-2xl font-semibold">
                    {stats.completed.toLocaleString()}
                </dd>
            </div>
            <div>
                <dt className="text-[11px] tracking-wider text-[#706f6c] uppercase dark:text-[#A1A09A]">
                    Full-time staff
                </dt>
                <dd className="mt-1 text-2xl font-semibold">{stats.workers}</dd>
            </div>
            <div>
                <dt className="text-[11px] tracking-wider text-[#706f6c] uppercase dark:text-[#A1A09A]">
                    Open gigs
                </dt>
                <dd className="mt-1 text-2xl font-semibold">{stats.open}</dd>
            </div>
        </dl>
    );
}
