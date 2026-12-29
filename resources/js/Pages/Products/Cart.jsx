import { Head, Link, useForm, usePage } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Trash2, ShoppingCart } from 'lucide-react';

export default function Cart({ items, total }) {
  const { auth } = usePage().props;
  const checkout = useForm({ customer_email: auth?.user?.email || '' });
  const remove = useForm({});

  const removeItem = (slug) => {
    remove.post(`/cart/remove/${slug}`, { preserveScroll: true });
  };

  const submitCheckout = (e) => {
    e.preventDefault();
    checkout.post('/checkout');
  };

  const money = (n) => `$${Number(n).toFixed(2)}`;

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
            <p className="cart-empty-title">Your cart is empty</p>
            <p className="cart-empty-text">Nothing in it yet. Browse the marketplace and add a product to start a checkout.</p>
            <Button asChild className="mt-4">
              <Link href="/store">Browse the marketplace</Link>
            </Button>
          </Card>
        ) : (
          <>
            <div>
              {items.map(({ product, quantity, line_total }) => (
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
                    <h3>
                      <Link href={`/store/${product.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>{product.name}</Link>
                    </h3>
                    <p>{product.category}</p>
                    <p style={{ marginTop: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
                      ${product.formatted_price} each &times; {quantity}
                    </p>
                  </div>
                  <div className="cart-item__actions" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1rem' }}>
                    <span className="cart-item-price">{money(line_total)}</span>
                    <button
                      type="button"
                      onClick={() => removeItem(product.slug)}
                      disabled={remove.processing}
                      style={{ background: 'none', border: 'none', color: 'var(--color-red)', cursor: 'pointer', display: 'flex', alignItems: 'center', fontSize: '0.85rem' }}
                      aria-label={`Remove ${product.name} from cart`}
                      title="Remove"
                    >
                      <Trash2 size={16} style={{ marginRight: '0.25rem' }} aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>
              <p style={{ fontFamily: 'var(--font-mono)' }}>Items: {items.reduce((s, l) => s + l.quantity, 0)}</p>
              <p style={{ fontFamily: 'var(--font-mono)' }}>Subtotal: {money(total)}</p>
              <p className="cart-summary-total">Total: {money(total)}</p>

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
                    />
                    {checkout.errors.customer_email && <p className="text-sm" style={{ color: 'var(--color-red-bright)' }}>{checkout.errors.customer_email}</p>}
                  </div>
                  <Button type="submit" className="w-full" disabled={checkout.processing}>
                    Proceed to Checkout
                  </Button>
                </form>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/store">Continue Shopping</Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </App>
  );
}
