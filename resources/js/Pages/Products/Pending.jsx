import { useEffect } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Button } from '@/components/ui/button';
import { Clock, XCircle } from 'lucide-react';

const POLL_INTERVAL_MS = 12000;

export default function Pending({ order, referenceNumber, failed = false }) {
  const restore = useForm({});

  /*
   * Real polling: while the payment is still unconfirmed, re-ask the server
   * for the order every few seconds so the page settles on its own instead of
   * claiming to update automatically while nothing ever reloads it. The
   * reload is partial - only the props this page renders are re-requested -
   * and the interval is cleaned up on unmount (a settled order swaps this
   * page for the success page, which unmounts it).
   */
  useEffect(() => {
    if (failed) {
      return undefined;
    }

    const interval = setInterval(() => {
      router.reload({ only: ['order', 'referenceNumber', 'failed'] });
    }, POLL_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [failed]);

  const restoreBasket = () => {
    restore.post('/cart/restore');
  };

  return (
    <App
      hero={
        <PageBanner
          eyebrow="Order Status"
          title={failed ? 'Payment not completed' : 'Confirming your payment'}
        />
      }
    >
      <Head
        title={(failed ? 'Payment not completed' : 'Confirming your payment') + ' - EINEVA Marketplace'}
        description={failed ? 'The payment provider reported that the payment was not completed.' : 'We are confirming your payment with the provider.'}
      >
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="checkout-container">
        <div style={{ textAlign: 'center', padding: '3.5rem 2rem', background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
          <div style={{
            width: 72, height: 72,
            border: `2px solid ${failed ? 'var(--color-red)' : 'var(--color-text-dim)'}`,
            color: failed ? 'var(--color-red)' : 'var(--color-text-dim)',
            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem',
          }}>
            {failed ? <XCircle size={34} aria-hidden="true" /> : <Clock size={34} aria-hidden="true" />}
          </div>

          {failed ? (
            <p style={{ color: 'var(--color-text-dim)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              The payment provider reported that this payment was not completed, so nothing has been charged.
              Your basket is saved - restore it and try again, or get in touch if the money has left your account
              and we have not seen it.
            </p>
          ) : (
            <>
              <p style={{ color: 'var(--color-text-dim)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                Your bank or mobile-money provider is still confirming this payment. This page updates automatically
                once it settles, and we will email a receipt to{' '}
                <strong>{order.customer_email || 'the address you supplied'}</strong>.
              </p>
              <p style={{ color: 'var(--color-text-dim)', fontSize: '0.85rem', marginBottom: '2rem' }}>
                Nothing has been lost. If the payment did go through it will be applied to this order automatically.
              </p>
            </>
          )}

          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
            Order {order.ulid}
            {referenceNumber && (<><br />Payment reference {referenceNumber}</>)}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: 320, margin: '0 auto' }}>
            {failed && (
              <Button type="button" onClick={restoreBasket} disabled={restore.processing}>
                {restore.processing ? 'Restoring basket…' : 'Restore basket'}
              </Button>
            )}
            {!failed && (
              <Button asChild>
                <Link href="/checkout/return">Check again</Link>
              </Button>
            )}
            <Button asChild variant="outline">
              <Link href={failed ? '/cart' : '/store'}>{failed ? 'Back to your cart' : 'Back to the store'}</Link>
            </Button>
          </div>

          <p style={{ marginTop: '2rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            Still not resolved after a few minutes?{' '}
            <Link href="/contact" style={{ color: 'var(--color-red)' }}>Contact us</Link> and quote the order reference above.
          </p>
        </div>
      </div>
    </App>
  );
}
