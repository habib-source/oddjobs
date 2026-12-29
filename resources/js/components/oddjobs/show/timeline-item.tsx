export function TimelineItem({
    label,
    at,
}: {
    label: string;
    at: string | null;
}) {
    const done = !!at;
    return (
        <li className="relative">
            <span
                className={`absolute top-1.5 -left-[1.4rem] flex h-3 w-3 items-center justify-center rounded-full border ${
                    done
                        ? 'border-[#f53003] bg-[#f53003] dark:border-[#FF4433] dark:bg-[#FF4433]'
                        : 'border-[#e3e3e0] bg-[#FDFDFC] dark:border-[#3E3E3A] dark:bg-[#0a0a0a]'
                }`}
            />
            <div className="flex items-center justify-between gap-3 text-sm">
                <span
                    className={
                        done
                            ? 'font-medium'
                            : 'text-[#706f6c] dark:text-[#A1A09A]'
                    }
                >
                    {label}
                </span>
                <span className="text-xs text-[#706f6c] dark:text-[#A1A09A]">
                    {done ? new Date(at!).toLocaleString() : '—'}
                </span>
            </div>
        </li>
    );
}
