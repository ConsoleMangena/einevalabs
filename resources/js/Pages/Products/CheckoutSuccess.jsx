import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

export default function CheckoutSuccess({ order, total }) {
  return (
    <App>
      <Head
        title="Order confirmed - EINEVA Marketplace"
        description="Your order has been received and payment confirmed."
      >
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="checkout-container">
        <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
          <div style={{
            width: 80, height: 80, background: 'rgba(34, 197, 94, 0.1)', border: '2px solid #22c55e', color: '#22c55e',
            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem',
          }}>
            <CheckCircle2 size={40} aria-hidden="true" />
          </div>

          <h1 style={{ marginBottom: '0.5rem', fontSize: '2rem', fontFamily: 'var(--font-heading)' }}>Payment confirmed</h1>
          <p style={{ color: 'var(--color-text-dim)', marginBottom: '2rem', fontSize: '1.1rem' }}>
            Your payment was verified with our payment provider. Thank you.
          </p>

          <div style={{ display: 'inline-block', padding: '1rem 2rem', background: 'rgba(127,127,127,0.06)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', margin: '0 auto 2rem' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-dim)', textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: '0.25rem' }}>Total paid</span>
            <span style={{ fontSize: '1.75rem', fontFamily: 'var(--font-mono)' }}>{order.currency} {order.formatted_total ?? Number(total).toFixed(2)}</span>
          </div>

          <dl style={{ maxWidth: 420, margin: '0 auto 2rem', textAlign: 'left', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.5rem 1rem', fontSize: '0.9rem' }}>
            <dt style={{ color: 'var(--color-text-dim)' }}>Order reference</dt>
            <dd style={{ margin: 0, fontFamily: 'var(--font-mono)', wordBreak: 'break-all' }}>{order.ulid}</dd>

            {order.reference_number && (
              <>
                <dt style={{ color: 'var(--color-text-dim)' }}>Payment reference</dt>
                <dd style={{ margin: 0, fontFamily: 'var(--font-mono)', wordBreak: 'break-all' }}>{order.reference_number}</dd>
              </>
            )}

            <dt style={{ color: 'var(--color-text-dim)' }}>Items</dt>
            <dd style={{ margin: 0 }}>
              {(order.items || []).map((item, i) => (
                <div key={i}>
                  {item.quantity ?? 0} &times; {item.name ?? 'Item'}
                  &mdash; {order.currency} {Number(item.line_total ?? 0).toFixed(2)}
                </div>
              ))}
            </dd>
          </dl>

          <p style={{ color: 'var(--color-text-dim)', lineHeight: 1.6, maxWidth: 400, margin: '0 auto 2rem' }}>
            Our team will contact you within the next 24 hours regarding delivery tracking and installation details.
          </p>

          <Button asChild>
            <Link href="/store">
              <ArrowLeft size={18} aria-hidden="true" />
              Return to Catalogue
            </Link>
          </Button>
        </div>
      </div>
    </App>
  );
}
