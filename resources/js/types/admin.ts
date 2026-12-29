export type UserFilter = 'all' | 'clients' | 'workers' | 'admins' | 'suspended';

export type AdminUser = {
    id: number;
    name: string;
    email: string;
    role: string;
    deleted_at: string | null;
};
