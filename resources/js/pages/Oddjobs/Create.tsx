import { Head, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Create({ categories }: { categories: { id: number; name: string }[] }) {
    const form = useForm({ title: '', description: '', category_id: '', pay_amount: '', pay_method: 'cash', location: '', save_as_draft: false });
    type TextField = Exclude<keyof typeof form.data, 'save_as_draft'>;
    const bind = (key: TextField) => ({
        id: key,
        value: form.data[key],
        onChange: (e: { target: { value: string } }) => form.setData(key, e.target.value),
    });
    const field = (key: TextField, label: string, control: React.ReactNode) => (
        <div>
            <label htmlFor={key} className="text-sm font-medium">{label}</label>
            {control}
            <InputError message={form.errors[key]} />
        </div>
    );

    return (
        <main className="mx-auto w-full max-w-4xl space-y-10 p-6">
            <Head title="Post a job" />
            <h1 className="font-heading text-3xl font-bold">Post a job</h1>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); form.setData('save_as_draft', false); form.post('/oddjobs'); }}>
                {field('title', 'Title', <Input {...bind('title')} required />)}
                {field('description', 'Description', <textarea {...bind('description')} required rows={5} className="block w-full border bg-background p-2 text-sm" />)}
                {field('category_id', 'Category', (
                    <select {...bind('category_id')} className="block w-full border bg-background p-2 text-sm">
                        <option value="">None</option>
                        {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                ))}
                {field('pay_amount', 'Pay (¥)', <Input {...bind('pay_amount')} type="number" min="0" required />)}
                {field('pay_method', 'Pay method', (
                    <select {...bind('pay_method')} className="block w-full border bg-background p-2 text-sm">
                        {['cash', 'snacks', 'promise', 'bank_transfer', 'other'].map((m) => <option key={m} value={m}>{m.replace('_', ' ')}</option>)}
                    </select>
                ))}
                {field('location', 'Location (optional)', <Input {...bind('location')} />)}
                <div className="flex flex-wrap gap-2">
                    <Button type="submit" disabled={form.processing}>Post job</Button>
                    <Button type="button" variant="outline" disabled={form.processing} onClick={() => { form.transform((data) => ({ ...data, save_as_draft: true })); form.post('/oddjobs', { onFinish: () => form.transform((data) => ({ ...data, save_as_draft: false })) }); }}>Save as draft</Button>
                </div>
            </form>
        </main>
    );
}

Create.layout = {
    breadcrumbs: [
        { title: 'Post a job', href: '/oddjobs/create' },
    ],
};
