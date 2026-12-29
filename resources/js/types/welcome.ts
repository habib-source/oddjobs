export type FeaturedJob = {
    uuid: string;
    title: string;
    client: string;
    pay: number;
    tag: string | null;
    desc: string;
    url: string;
};

export type BoardJob = {
    uuid: string;
    title: string;
    pay: number;
    pay_method: string;
};

export type Stats = {
    completed: number;
    workers: number;
    open: number;
};
