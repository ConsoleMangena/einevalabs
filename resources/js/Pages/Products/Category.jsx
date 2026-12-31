import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Search, X } from 'lucide-react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import Pagination from '@/components/Pagination';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function ProductsCategory({ products, category, filters = { q: '', sort: 'latest' } }) {
  const [query, setQuery] = useState(filters.q || '');
  const [sort, setSort] = useState(filters.sort || 'latest');
  const baseUrl = `/store/category/${encodeURIComponent(category)}`;

  const applyFilters = (nextQuery, nextSort) => {
    const params = {};
    if (nextQuery.trim() !== '') params.q = nextQuery.trim();
    if (nextSort && nextSort !== 'latest') params.sort = nextSort;
    router.get(baseUrl, params, { preserveState: true, preserveScroll: true, replace: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    applyFilters(query, sort);
  };

  const handleSortChange = (e) => {
    const nextSort = e.target.value;
    setSort(nextSort);
    applyFilters(query, nextSort);
  };

  const clearFilters = () => {
    setQuery('');
    setSort('latest');
    router.get(baseUrl, {}, { preserveState: true, preserveScroll: true, replace: true });
  };

  return (
    <App
      hero={
        <PageBanner
          backHref="/store"
          backLabel="Back to Marketplace"
          eyebrow="Marketplace Category"
          title={category}
          subtitle={`Showing ${products.total} ${products.total === 1 ? 'item' : 'items'} in this category.`}
        />
      }
    >
      <Head
        title={`${category} | EINEVA Marketplace`}
        description={`Browse ${category} at EINEVA Marketplace, the EINEVA Labs equipment store.`}
      >
        <link rel="canonical" href={`https://eineva.co.zw/store/category/${encodeURIComponent(category)}`} />
      </Head>

      <div
        className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4"
        style={{ marginBottom: '2rem', marginTop: '1.5rem' }}
      >
        <form onSubmit={handleSubmit} className="flex flex-1 flex-wrap items-center gap-2" role="search" aria-label={`Search ${category}`}>
          <div className="relative flex-1" style={{ minWidth: 200, maxWidth: 380 }}>
            <Search
              size={15}
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--color-text-dim)',
                pointerEvents: 'none',
              }}
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${category}…`}
              style={{ paddingLeft: 36 }}
              aria-label={`Search ${category}`}
            />
          </div>
          <Button type="submit" variant="secondary">Search</Button>
          {(filters.q || filters.sort !== 'latest') && (
            <Button type="button" variant="ghost" onClick={clearFilters}>
              <X size={14} aria-hidden="true" className="mr-1" />
              Clear
            </Button>
          )}
        </form>

        <div className="flex items-center gap-2">
          <label htmlFor="category-sort" style={{ fontSize: '0.82rem', color: 'var(--color-text-dim)', fontFamily: 'var(--font-mono)' }}>
            Sort:
          </label>
          <select
            id="category-sort"
            value={sort}
            onChange={handleSortChange}
            style={{
              height: 38,
              padding: '0 0.75rem',
              borderRadius: 'var(--radius-sm)',
              border: 'var(--hairline)',
              background: 'var(--color-bg-card)',
              color: 'var(--color-text)',
              fontSize: '0.86rem',
            }}
          >
            <option value="latest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name">Name: A–Z</option>
          </select>
        </div>
      </div>

      <div className="product-grid">
        {products.data.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', background: 'var(--color-bg-card)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--color-border)' }}>
            <p style={{ color: 'var(--color-text-dim)', fontFamily: 'var(--font-mono)', marginBottom: '1rem' }}>
              No items in {category} matched your search.
            </p>
            <Button variant="outline" onClick={clearFilters}>Clear filter</Button>
          </div>
        ) : (
          products.data.map((product) => (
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
                  {/* Styled span, not a nested <button>: the whole card is
                      the single link and single tab stop, and a real button
                      inside the link would be invalid HTML. buttonVariants +
                      data-slot give the span the exact classes and CSS hooks
                      the Button had. */}
                  <span
                    data-slot="button"
                    className={cn(buttonVariants({ variant: 'secondary' }), 'w-full')}
                  >
                    View Details
                  </span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>

      <Pagination paginator={products} />
    </App>
  );
}
