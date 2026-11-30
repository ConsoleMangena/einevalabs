import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

/**
 * "Request a quote" modal. Opens prefilled for a department and posts to the
 * same /contact endpoint as the contact page.
 */
export default function QuoteDialog({ dept, label, triggerClassName = 'btn btn-primary dept-cta', children = 'Request a quote' }) {
  const [open, setOpen] = useState(false);
  const form = useForm({
    name: '',
    email: '',
    department: dept || '',
    subject: label ? `${label} enquiry` : '',
    message: '',
    botcheck: '',
  });

  const submit = (e) => {
    e.preventDefault();
    form.post('/contact', {
      preserveScroll: true,
      onSuccess: () => {
        setOpen(false);
        form.reset();
        toast.success('Enquiry sent — we will get back to you within one working day.');
      },
      onError: () => toast.error('Please check the form and try again.'),
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button" className={triggerClassName}>{children}</button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Request a quote{label ? ` — ${label}` : ''}</DialogTitle>
          <DialogDescription>Tell us a little about the engagement and we will reply with a scoped estimate.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="q-name">Name</Label>
              <Input id="q-name" required value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} placeholder="Your name" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="q-email">Email</Label>
              <Input id="q-email" type="email" required value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} placeholder="you@company.com" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="q-message">What are you trying to solve?</Label>
            <Textarea id="q-message" required minLength={10} maxLength={5000} value={form.data.message} onChange={(e) => form.setData('message', e.target.value)} placeholder="A few sentences is plenty…" />
          </div>
          <Button type="submit" disabled={form.processing}>{form.processing ? 'Sending…' : 'Send enquiry'}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
