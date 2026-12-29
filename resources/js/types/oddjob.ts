export type ApplicationStatus =
    | 'pending'
    | 'accepted'
    | 'rejected'
    | 'withdrawn';
export type JobStatus =
    | 'draft'
    | 'open'
    | 'in_progress'
    | 'completed'
    | 'cancelled';

export type Contact = {
    name: string;
    email?: string | null;
    phone?: string | null;
};

export type JobDetail = {
    uuid: string;
    title: string;
    description: string;
    pay_amount: number;
    pay_method: string;
    location: string | null;
    status: JobStatus;
    payment_status: 'unpaid' | 'paid';
    published_at: string | null;
    assigned_at: string | null;
    completed_at: string | null;
    cancelled_at: string | null;
    paid_at: string | null;
    client: Contact;
    worker: Contact | null;
    category: { name: string } | null;
};

export type JobApplication = {
    uuid: string;
    message: string;
    proposed_pay: number | null;
    status: ApplicationStatus;
    responded_at: string | null;
    created_at: string | null;
    user: { name: string; username: string | null };
};

export type MyApplication = {
    uuid: string;
    status: ApplicationStatus;
    message: string;
};
