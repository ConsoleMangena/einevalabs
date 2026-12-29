import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Button } from '@/components/ui/button';

export default function ProductShow({ product }) {
  const gallery = [...(product.image_url ? [product.image_url] : []), ...(product.gallery_urls || [])]
    .filter((url, i, all) => all.indexOf(url) === i);
  const [mainImage, setMainImage] = useState(gallery[0] || null);
  const cart = useForm({});

  const addToCart = (e) => {
    e.preventDefault();
    cart.post(`/store/${product.slug}/add-to-cart`, { preserveScroll: true });
  };

  const specs = Object.entries(product.specs || {});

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
        description={(product.description || '').replace(/<[^>]*>/g, '').slice(0, 150)}
      >
        <link rel="canonical" href={`https://eineva.co.zw/store/${product.slug}`} />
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
            <h1>{product.name}</h1>

            {product.purchasable ? (
              <p className="detail-price">${product.formatted_price}</p>
            ) : (
              <p className="detail-price detail-price--request">Price on request</p>
            )}

            <div className="detail-desc" dangerouslySetInnerHTML={{ __html: product.description || '' }} />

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

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              {product.purchasable ? (
                <form onSubmit={addToCart} style={{ display: 'inline' }}>
                  <Button type="submit" disabled={cart.processing}>Add to Cart</Button>
                </form>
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
            </div>

            <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>
              * Availability and final pricing subject to stock. We will contact you within 24h.
            </p>
          </div>
        </div>
      </div>
    </App>
  );
}
