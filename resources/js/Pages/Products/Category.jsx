import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';
import Pagination from '@/components/Pagination';
import { Button } from '@/components/ui/button';

export default function ProductsCategory({ products, category }) {
  return (
    <App>
      <Head
        title={`${category} - EINEVA Marketplace`}
        description={`Browse ${category} at EINEVA Marketplace, the EINEVA Labs equipment store.`}
      >
        <link rel="canonical" href={`https://eineva.co.zw/store/category/${encodeURIComponent(category)}`} />
      </Head>

      <Link href="/store" className="back-link">&larr; Back to EINEVA Marketplace</Link>

      <div className="store-hero" style={{ padding: '3rem 1rem' }}>
        <h1 className="page-title">{category}</h1>
        <p className="page-sub">
          Showing {products.total} {products.total === 1 ? 'item' : 'items'} in this category.
        </p>
      </div>

      <div className="product-grid">
        {products.data.map((product) => (
          <Link key={product.id} href={`/store/${product.slug}`} className="product-card">
            <div className="product-image">
              {product.image_url ? (
                <img src={product.image_url} alt={product.name} loading="lazy" />
              ) : (
                <span className="no-image">No image available</span>
              )}
            </div>
            <div className="product-content">
              <p className="product-category">{product.category}</p>
              <h2 className="product-title">{product.name}</h2>
              {product.purchasable ? (
                <p className="product-price">${product.formatted_price}</p>
              ) : (
                <p className="product-price product-price--request">Price on request</p>
              )}
              <div className="product-footer">
                <Button variant="secondary" className="w-full">View Details</Button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <Pagination paginator={products} />
    </App>
  );
}
