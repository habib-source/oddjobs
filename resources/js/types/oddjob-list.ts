export type ListedJob = {
    uuid: string;
    title: string;
    description: string;
    pay_amount: number;
    pay_method: string;
    location: string | null;
    status: string;
    published_at: string | null;
    client: { name: string };
    category: { name: string; slug: string } | null;
};

export type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

export type Category = { id: number; name: string; slug: string };

export type JobFilters = { q: string | null; category_id: number | null };

export type PaginatedJobs = {
    data: ListedJob[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: PaginationLink[];
};
