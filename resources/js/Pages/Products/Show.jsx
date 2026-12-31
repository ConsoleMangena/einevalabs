import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { MessageCircle } from 'lucide-react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Button } from '@/components/ui/button';

export default function ProductShow({ product, relatedProducts = [] }) {
  const gallery = [...(product.image_url ? [product.image_url] : []), ...(product.gallery_urls || [])]
    .filter((url, i, all) => all.indexOf(url) === i);
  const [mainImage, setMainImage] = useState(gallery[0] || null);
  const cart = useForm({});
  const [addedToCart, setAddedToCart] = useState(false);

  const addToCart = (e) => {
    e.preventDefault();
    cart.post(`/store/${product.slug}/add-to-cart`, {
      preserveScroll: true,
      // Keep this component instance (and the addedToCart flag) alive across
      // the post/redirect round-trip.
      preserveState: true,
      // The server redirects back with a flash either way (also on failure,
      // e.g. the per-line quantity cap), so only confirm when the success
      // flash is actually present.
      onSuccess: (page) => {
        if (page.props.flash?.success) setAddedToCart(true);
      },
    });
  };

  const specs = Object.entries(product.specs || {});
  const plainDescription = (product.description || '').replace(/<[^>]*>/g, '').slice(0, 155);
  const productUrl = `https://eineva.co.zw/store/${product.slug}`;
  const whatsappText = encodeURIComponent(
    `Hello EINEVA Labs, I'd like to enquire about ${product.name} (${productUrl}).`,
  );

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    category: product.category,
    description: plainDescription || undefined,
    image: gallery.length > 0 ? gallery : undefined,
    url: productUrl,
    brand: {
      '@type': 'Brand',
      name: 'EINEVA Labs',
    },
    ...(product.purchasable && product.price !== null
      ? {
          offers: {
            '@type': 'Offer',
            price: Number(product.price).toFixed(2),
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            url: productUrl,
          },
        }
      : {}),
  };

  return (
    <App
      hero={
        <PageBanner
          backHref="/store"
          backLabel="Back to Marketplace"
          eyebrow={product.category}
          title={product.name}
        />
      }
    >
      <Head
        title={`${product.name} - EINEVA Marketplace`}
        description={plainDescription}
      >
        <link rel="canonical" href={productUrl} />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={productUrl} />
        <meta property="og:title" content={`${product.name} - EINEVA Marketplace`} />
        <meta property="og:description" content={plainDescription} />
        {gallery[0] && <meta property="og:image" content={gallery[0]} />}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      </Head>

      <div className="product-detail">
        <div className="detail-grid">
          <div className="detail-gallery">
            <div className="detail-image">
              {mainImage ? (
                <img src={mainImage} alt={product.name} id="mainImage" />
              ) : (
                <span className="no-image">No image available</span>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="thumbnail-row" role="group" aria-label="Product images">
                {gallery.map((image, i) => (
                  <button
                    key={image}
                    type="button"
                    className="thumbnail"
                    aria-label={`View image ${i + 1}`}
                    aria-current={image === mainImage ? 'true' : 'false'}
                    onClick={() => setMainImage(image)}
                  >
                    <img src={image} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="detail-info">
            <span className="detail-category">{product.category}</span>
            {/* h2, not h1: PageBanner already renders the page's single h1
                with this same text. The inline styles mirror the
                `.detail-info h1` rule in public/assets/styles.css (which
                cannot target an h2) so the visual design is unchanged. */}
            <h2
              style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginBottom: '0.5rem' }}
            >
              {product.name}
            </h2>

            {product.purchasable ? (
              <p className="detail-price">${product.formatted_price}</p>
            ) : (
              <p className="detail-price detail-price--request">Price on request</p>
            )}

            {/* description_html is produced server-side by CommonMark with
                html_input=escape and allow_unsafe_links=false. */}
            <div className="detail-desc" dangerouslySetInnerHTML={{ __html: product.description_html || '' }} />

            {specs.length > 0 && (
              <>
                <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem', fontSize: '1.25rem' }}>Technical Specifications</h2>
                <table className="specs-table">
                  <caption className="sr-only">Technical specifications for {product.name}</caption>
                  <tbody>
                    {specs.map(([key, value]) => (
                      <tr key={key}>
                        <th scope="row">{key}</th>
                        <td>{typeof value === 'object' ? JSON.stringify(value) : String(value)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
              {product.purchasable ? (
                <div>
                  <form onSubmit={addToCart} style={{ display: 'inline' }}>
                    <Button type="submit" disabled={cart.processing}>
                      {cart.processing ? 'Adding…' : 'Add to Cart'}
                    </Button>
                  </form>
                  {/* Persistent inline confirmation under the button: the
                      sonner toast alone is easy to miss next to the WhatsApp
                      floating button. The status paragraph stays mounted
                      (empty until the first successful add) so screen readers
                      announce the change. */}
                  <p
                    role="status"
                    style={
                      addedToCart
                        ? { marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text)' }
                        : undefined
                    }
                  >
                    {addedToCart && (
                      <>
                        Added to cart <span aria-hidden="true">✓</span>{' '}
                        <Link
                          href="/cart"
                          style={{ color: 'var(--color-red-bright)', fontWeight: 600, textDecoration: 'underline' }}
                        >
                          View cart
                        </Link>
                      </>
                    )}
                  </p>
                </div>
              ) : (
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-dim)' }}>
                  This item is available on request.
                </p>
              )}

              <Button asChild variant="outline">
                <Link href={`/contact?subject=${encodeURIComponent('Inquiry about ' + product.name)}`}>
                  Request a Quote
                </Link>
              </Button>

              <Button asChild variant="secondary">
                <a
                  href={`https://wa.me/263789575175?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={15} aria-hidden="true" className="mr-1.5" />
                  Ask on WhatsApp
                </a>
              </Button>
            </div>

            <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>
              * Availability and final pricing subject to stock. We will contact you within 24h.
            </p>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section style={{ marginTop: '4rem', paddingTop: '2.5rem', borderTop: 'var(--hairline)' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--color-ink)' }}>
                More in {product.category}
              </h2>
              <Link
                href={`/store/category/${encodeURIComponent(product.category)}`}
                style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--color-red-bright)', textDecoration: 'none' }}
              >
                View all →
              </Link>
            </div>
            <div className="product-grid" style={{ padding: 0, maxWidth: 'none' }}>
              {relatedProducts.map((related) => (
                <Link key={related.id} href={`/store/${related.slug}`} className="product-card">
                  <div className="product-image">
                    {related.image_url ? (
                      <img src={related.image_url} alt={related.name} loading="lazy" />
                    ) : (
                      <span className="no-image">No image available</span>
                    )}
                  </div>
                  <div className="product-content">
                    <p className="product-category">{related.category}</p>
                    <h3 className="product-title">{related.name}</h3>
                    {related.purchasable ? (
                      <p className="product-price">${related.formatted_price}</p>
                    ) : (
                      <p className="product-price product-price--request">Price on request</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </App>
  );
}
