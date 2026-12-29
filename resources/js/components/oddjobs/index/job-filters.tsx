import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { Category } from '@/types';

type Props = {
    categories: Category[];
    search: string;
    categoryId: string;
    hasActiveFilters: boolean;
    onSearchChange: (value: string) => void;
    onCategoryChange: (value: string) => void;
    clear: () => void;
};

export function JobFilters({
    categories,
    search,
    categoryId,
    hasActiveFilters,
    onSearchChange,
    onCategoryChange,
    clear,
}: Props) {
    return (
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Input
                type="search"
                placeholder="Search titles and descriptions…"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                className="sm:max-w-md"
            />

            <Select
                value={categoryId}
                onValueChange={(v) => onCategoryChange(v ?? 'all')}
                items={[
                    { value: 'all', label: 'All categories' },
                    ...categories.map((c) => ({
                        value: String(c.id),
                        label: c.name,
                    })),
                ]}
            >
                <SelectTrigger className="sm:w-56">
                    <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All categories</SelectItem>
                    {categories.map((c) => (
                        <SelectItem key={c.id} value={String(c.id)}>
                            {c.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clear}>
                    Clear filters
                </Button>
            )}
        </div>
    );
}
