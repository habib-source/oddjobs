import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function EmptyJobs({
    hasActiveFilters,
    onClear,
}: {
    hasActiveFilters: boolean;
    onClear: () => void;
}) {
    return (
        <Card className="border-dashed">
            <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
                <h3 className="text-lg font-semibold">Nothing here</h3>
                <p className="max-w-md text-sm text-[#706f6c] dark:text-[#A1A09A]">
                    No open odd jobs match your filters. Try clearing them, or
                    post the first one — Gin-san is asleep anyway.
                </p>
                {hasActiveFilters && (
                    <Button variant="outline" size="sm" onClick={onClear}>
                        Clear filters
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}
