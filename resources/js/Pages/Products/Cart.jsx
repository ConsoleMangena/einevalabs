import { useEffect, useRef, useState } from 'react';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Trash2, ShoppingCart, Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import { formatMoney } from '@/lib/format';

export default function Cart({ items, total, currency = 'USD' }) {
  const { auth } = usePage().props;
  const checkout = useForm({ customer_email: auth?.user?.email || '' });
  const remove = useForm({});
  const [busySlug, setBusySlug] = useState(null);
  const [clearing, setClearing] = useState(false);

  /*
   * Focus management for removals: the remove button that had focus unmounts
   * together with its line item, which would drop keyboard focus to <body>.
   * Remember the removed line's position and, once the new items have
   * rendered, move focus to the next line's remove button - or to the
   * empty-cart heading when no line is left.
   */
  const pendingFocusIndex = useRef(null);

  useEffect(() => {
    if (pendingFocusIndex.current === null) {
      return;
    }

    const index = pendingFocusIndex.current;
    pendingFocusIndex.current = null;

    const buttons = document.querySelectorAll('[data-cart-remove]');

    if (buttons.length === 0) {
      document.getElementById('cart-empty-heading')?.focus();
      return;
    }

    buttons[Math.min(index, buttons.length - 1)]?.focus();
  }, [items]);

  const removeItem = (slug, index) => {
    pendingFocusIndex.current = index;
    remove.post(`/cart/remove/${slug}`, {
      preserveScroll: true,
      onError: () => {
        pendingFocusIndex.current = null;
      },
    });
  };

  const updateQuantity = (slug, quantity) => {
    setBusySlug(slug);
    router.post(
      `/cart/update/${slug}`,
      { quantity },
      {
        preserveScroll: true,
        onFinish: () => setBusySlug(null),
      },
    );
  };

  const clearCart = () => {
    setClearing(true);
    router.post(
      '/cart/clear',
      {},
      {
        preserveScroll: true,
        onFinish: () => setClearing(false),
      },
    );
  };

  const submitCheckout = (e) => {
    e.preventDefault();
    checkout.post('/checkout');
  };

  return (
    <App
      hero={
        <PageBanner
          backHref="/store"
          backLabel="Continue Shopping"
          eyebrow="Marketplace"
          title="Your Cart"
        />
      }
    >
      <Head
        title="Cart - EINEVA Marketplace"
        description="Your selected items from EINEVA Marketplace store"
      >
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="cart-container">
        {items.length === 0 ? (
          <Card className="cart-empty">
            <ShoppingCart size={52} strokeWidth={1.5} style={{ display: 'block', margin: '0 auto 1rem' }} aria-hidden="true" />
            <p id="cart-empty-heading" tabIndex={-1} className="cart-empty-title">Your cart is empty</p>
            <p className="cart-empty-text">Nothing in it yet. Browse the marketplace and add a product to start a checkout.</p>
            <Button asChild className="mt-4">
              <Link href="/store">Browse the marketplace</Link>
            </Button>
          </Card>
        ) : (
          <>
            <div>
              {items.map(({ product, quantity, line_total }, index) => {
                const isBusy = busySlug === product.slug;
                return (
                  <div className="cart-item" key={product.slug}>
                    <img
                      src={product.image_url || '/assets/logo/logo-mark.png'}
                      alt=""
                      className="cart-item-image"
                      loading="lazy"
                      width="120"
                      height="120"
                    />
                    <div className="cart-item-details">
                      <h2 className="[font-family:var(--font-heading)] text-base mb-1">
                        <Link href={`/store/${product.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>{product.name}</Link>
                      </h2>
                      <p>{product.category}</p>
                      <p style={{ marginTop: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
                        {formatMoney(product.price, currency)} each
                      </p>

                      <div
                        className="inline-flex items-center gap-2"
                        role="group"
                        style={{
                          marginTop: '0.75rem',
                          border: 'var(--hairline)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '0.15rem',
                          width: 'fit-content',
                        }}
                        aria-label={`Quantity controls for ${product.name}`}
                      >
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.slug, quantity - 1)}
                          disabled={isBusy || quantity <= 1}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="grid h-11 w-11 place-items-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--color-text)',
                          }}
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <span
                          aria-live="polite"
                          style={{
                            minWidth: 28,
                            textAlign: 'center',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.88rem',
                            fontWeight: 600,
                          }}
                        >
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.slug, quantity + 1)}
                          disabled={isBusy}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="grid h-11 w-11 place-items-center cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--color-text)',
                          }}
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <div className="cart-item__actions" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1rem' }}>
                      <span className="cart-item-price">{formatMoney(line_total, currency)}</span>
                      <button
                        type="button"
                        data-cart-remove
                        onClick={() => removeItem(product.slug, index)}
                        disabled={remove.processing || isBusy}
                        style={{ background: 'none', border: 'none', color: 'var(--color-red)', cursor: 'pointer', display: 'flex', alignItems: 'center', fontSize: '0.85rem' }}
                        aria-label={`Remove ${product.name} from cart`}
                        title="Remove"
                      >
                        <Trash2 size={16} style={{ marginRight: '0.25rem' }} aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}

              <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={clearCart}
                  disabled={clearing}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-text-dim)',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    textDecoration: 'underline',
                  }}
                >
                  {clearing ? 'Clearing cart…' : 'Clear cart'}
                </button>
              </div>
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>
              <p style={{ fontFamily: 'var(--font-mono)' }}>Items: {items.reduce((s, l) => s + l.quantity, 0)}</p>
              <p style={{ fontFamily: 'var(--font-mono)' }}>Subtotal: {formatMoney(total, currency)}</p>
              <p className="cart-summary-total">Total: {formatMoney(total, currency)}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
                {/* Checkout creates a real order and spends a gateway reference
                    number, so it stays a POST behind CSRF protection. */}
                <form onSubmit={submitCheckout}>
                  <div className="field" style={{ marginBottom: '1rem' }}>
                    <Label htmlFor="customer_email" style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-dim)', marginBottom: '0.35rem' }}>Email for your receipt</Label>
                    <Input
                      type="email"
                      id="customer_email"
                      name="customer_email"
                      value={checkout.data.customer_email}
                      onChange={(e) => checkout.setData('customer_email', e.target.value)}
                      placeholder="you@example.com"
                      required
                      aria-invalid={checkout.errors.customer_email ? true : undefined}
                      aria-describedby={checkout.errors.customer_email ? 'customer_email-error' : undefined}
                    />
                    {checkout.errors.customer_email && (
                      <p id="customer_email-error" role="alert" className="text-sm" style={{ color: 'var(--color-red-bright)' }}>
                        {checkout.errors.customer_email}
                      </p>
                    )}
                  </div>
                  <Button type="submit" className="w-full" disabled={checkout.processing}>
                    {checkout.processing ? 'Redirecting to payment…' : 'Proceed to Checkout'}
                  </Button>
                </form>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/store">Continue Shopping</Link>
                </Button>

                <div
                  style={{
                    marginTop: '0.5rem',
                    paddingTop: '1rem',
                    borderTop: 'var(--hairline)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.65rem',
                    fontSize: '0.8rem',
                    color: 'var(--color-text-dim)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={15} aria-hidden="true" style={{ color: 'var(--color-red-bright)', flexShrink: 0 }} />
                    <span>Secure checkout powered by <strong>Pesepay</strong></span>
                  </div>
                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Accepted payment methods">
                    {['EcoCash', 'Visa', 'Mastercard', 'InnBucks'].map((method) => (
                      <span
                        key={method}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          padding: '0.2rem 0.5rem',
                          border: 'var(--hairline)',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--color-bg-sunken)',
                          color: 'var(--color-text)',
                        }}
                      >
                        {method}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-start gap-2">
                    <Truck size={15} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>Order confirmation is emailed immediately. Hardware dispatch &amp; pickup arranged within Zimbabwe.</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </App>
  );
}
