import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function CreateAdminForm() {
    const { data, setData, post, reset, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
    });
    const error = errors.name ?? errors.email ?? errors.password;

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/admin/users/admin', { onSuccess: () => reset() });
    };

    return (
        <section className="space-y-3">
            <h2 className="font-heading text-lg font-semibold">
                Create admin user
            </h2>
            <form className="flex flex-wrap gap-2" onSubmit={submit}>
                <Input
                    placeholder="Name"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    required
                />
                <Input
                    type="email"
                    placeholder="Email"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    required
                />
                <Input
                    type="password"
                    placeholder="Password (min 8)"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    required
                    minLength={8}
                />
                <Button type="submit" disabled={processing}>
                    Create admin
                </Button>
            </form>
            {error && (
                <p role="alert" className="text-sm text-destructive">
                    {error}
                </p>
            )}
        </section>
    );
}
