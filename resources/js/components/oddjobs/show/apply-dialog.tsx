import { router, usePage } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { JobDetail } from '@/types';

export function ApplyDialog({ oddJob }: { oddJob: JobDetail }) {
    const { errors } = usePage().props;
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [proposedPay, setProposedPay] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        router.post(
            `/oddjobs/${oddJob.uuid}/apply`,
            { message, proposed_pay: proposedPay || null },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setOpen(false);
                    setMessage('');
                    setProposedPay('');
                },
                onFinish: () => setSubmitting(false),
            },
        );
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={<Button />}>
                Apply for this job
            </DialogTrigger>
            <DialogContent>
                <form onSubmit={submit}>
                    <DialogHeader>
                        <DialogTitle>Apply to “{oddJob.title}”</DialogTitle>
                        <DialogDescription>
                            Convince {oddJob.client.name} you&apos;re the right
                            kind of weird for this.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 py-4">
                        {(errors.message || errors.proposed_pay) && (
                            <p
                                role="alert"
                                className="text-sm text-destructive"
                            >
                                {errors.message ?? errors.proposed_pay}
                            </p>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="message">Your pitch</Label>
                            <Textarea
                                id="message"
                                required
                                minLength={5}
                                rows={5}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="I can find any cat. I have a wooden sword."
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="proposed_pay">
                                Proposed pay{' '}
                                <span className="text-[#706f6c]">
                                    (optional)
                                </span>
                            </Label>
                            <Input
                                id="proposed_pay"
                                type="number"
                                min={0}
                                step="1"
                                value={proposedPay}
                                onChange={(e) => setProposedPay(e.target.value)}
                                placeholder={String(oddJob.pay_amount)}
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                            disabled={submitting}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={submitting || message.trim().length < 5}
                        >
                            {submitting ? 'Sending…' : 'Send application'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
