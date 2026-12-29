import { Head, Link, useForm } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';

const STATUS_META = {
  paid: { label: 'Paid', color: '#166534', bg: 'rgba(22, 101, 52, 0.1)', note: 'Payment confirmed. We will reach out regarding dispatch or pickup in Zimbabwe.' },
  pending: { label: 'Pending Confirmation', color: '#b45309', bg: 'rgba(180, 83, 9, 0.1)', note: 'Awaiting payment confirmation from Pesepay.' },
  failed: { label: 'Failed / Abandoned', color: '#b91c1c', bg: 'rgba(185, 28, 28, 0.1)', note: 'This order was not completed. Please start a new checkout or contact support.' },
  refunded: { label: 'Refunded', color: '#374151', bg: 'rgba(55, 65, 81, 0.1)', note: 'This order has been refunded.' },
};

export default function OrderStatus({ order = null, lookup = { reference: '', email: '' }, notFound = false }) {
  const form = useForm({
    reference: lookup.reference || '',
    email: lookup.email || '',
  });

  const submit = (e) => {
    e.preventDefault();
    form.post('/orders/status', { preserveScroll: true });
  };

  const meta = order ? (STATUS_META[order.status] || STATUS_META.pending) : null;

  return (
    <App
      hero={
        <PageBanner
          backHref="/store"
          backLabel="Back to Marketplace"
          eyebrow="Marketplace"
          title="Order Status"
          subtitle="Check the status of your order using your Pesepay reference number and checkout email."
        />
      }
    >
      <Head
        title="Order Status - EINEVA Marketplace"
        description="Look up your EINEVA Marketplace order status using your reference number and email address."
      >
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="mx-auto max-w-[680px] px-4 py-8">
        <Card className="p-6">
          <form onSubmit={submit} className="space-y-4">
            <div>
              <Label htmlFor="order-reference">Reference number (or Order ID)</Label>
              <Input
                id="order-reference"
                type="text"
                value={form.data.reference}
                onChange={(e) => form.setData('reference', e.target.value)}
                placeholder="e.g. 01J... or gateway reference"
                required
                className="mt-1"
              />
              {form.errors.reference && (
                <p className="mt-1 text-sm" style={{ color: 'var(--color-red-bright)' }}>{form.errors.reference}</p>
              )}
            </div>

            <div>
              <Label htmlFor="order-email">Checkout email</Label>
              <Input
                id="order-email"
                type="email"
                value={form.data.email}
                onChange={(e) => form.setData('email', e.target.value)}
                placeholder="you@example.com"
                required
                className="mt-1"
              />
              {form.errors.email && (
                <p className="mt-1 text-sm" style={{ color: 'var(--color-red-bright)' }}>{form.errors.email}</p>
              )}
            </div>

            <Button type="submit" disabled={form.processing} className="w-full">
              {form.processing ? 'Checking…' : 'Check order status'}
            </Button>
          </form>
        </Card>

        {notFound && (
          <Card className="mt-6 p-6" style={{ borderColor: 'var(--color-red-bright)' }}>
            <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>No matching order found</p>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-dim)' }}>
              Double-check your reference number and email address, or <Link href="/contact" style={{ color: 'var(--color-red-bright)' }}>contact us</Link> for assistance.
            </p>
          </Card>
        )}

        {order && (
          <Card className="mt-6 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2" style={{ marginBottom: '1rem' }}>
              <div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--color-text-dim)' }}>
                  Reference
                </p>
                <p style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                  {order.reference_number || order.ulid}
                </p>
              </div>
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  padding: '0.25rem 0.65rem',
                  borderRadius: 'var(--radius-sm)',
                  color: meta.color,
                  background: meta.bg,
                }}
              >
                {meta.label}
              </span>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-dim)', marginBottom: '1.25rem' }}>
              {meta.note}
            </p>

            <div style={{ borderTop: 'var(--hairline)', paddingTop: '1rem', fontSize: '0.9rem' }}>
              {(order.items || []).map((line, i) => (
                <div key={`${line.slug || i}`} className="flex justify-between py-1.5">
                  <span>{line.name || 'Item'} &times; {line.quantity || 1}</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>${Number(line.line_total || 0).toFixed(2)}</span>
                </div>
              ))}
              <div className="flex justify-between pt-3 mt-2" style={{ borderTop: 'var(--hairline)', fontWeight: 700 }}>
                <span>Total ({order.currency})</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>${order.formatted_total}</span>
              </div>
            </div>
          </Card>
        )}
      </div>
    </App>
  );
}
