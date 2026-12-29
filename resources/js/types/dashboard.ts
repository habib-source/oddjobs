export type DashboardJob = {
    uuid: string;
    title: string;
    status: string;
    payment_status: 'unpaid' | 'paid';
    applications_count?: number;
    pending_applications_count?: number;
    worker?: { name: string } | null;
    client?: { name: string } | null;
};

export type DashboardApplication = {
    uuid: string;
    status: string;
    odd_job: DashboardJob | null;
};

export type JobRow = { key: string; job: DashboardJob; note?: string };

export type DashboardNotification = {
    id: string;
    message: string;
    job: string | null;
    read: boolean;
};
