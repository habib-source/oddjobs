export const payLabel = (amount: number, method: string): string => {
    if (method === 'promise') return 'Promise (probably)';
    if (method === 'snacks') return `¥${amount.toLocaleString()} + snacks`;
    return `¥${amount.toLocaleString()}`;
};

export const timeAgo = (iso: string | null): string => {
    if (!iso) return '—';
    const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
    return new Date(iso).toLocaleDateString();
};

export const initials = (name: string) => name.slice(0, 2).toUpperCase();
