import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Search, X } from 'lucide-react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import Pagination from '@/components/Pagination';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const CATEGORY_DESCRIPTIONS = {
  'Tracking Hardware': 'Industrial GPS trackers (Teltonika, Queclink), fuel probes & CAN-bus telemetry kits.',
  'Field & Lab Hardware': 'Prototyping boards, IoT sensors, and geospatial field accessories.',
  Workstations: 'Hardened laptops configured for security, GIS, and field engineering.',
  Comms: 'Secured handsets and dual-SIM roaming gear for remote operations.',
  'Apparel & Accessories': 'EINEVA Labs apparel, drinkware, and desk gear.',
  'Lab Hardware': 'Prototyping boards, sensors, and network gear.',
};

// Spoken wording for each sort option, used in the results live-region
// announcement so the message changes even when only the order changed.
const SORT_ANNOUNCEMENTS = {
  latest: 'newest first',
  price_asc: 'price low to high',
  price_desc: 'price high to low',
  name: 'name A to Z',
};

export default function ProductsIndex({ categories, previews, products = null, filters = { q: '', sort: 'latest' } }) {
  const [query, setQuery] = useState(filters.q || '');
  const [sort, setSort] = useState(filters.sort || 'latest');
  const entries = Object.entries(categories || {});
  const isFiltering = products !== null;

  const applyFilters = (nextQuery, nextSort) => {
    const params = {};
    if (nextQuery.trim() !== '') params.q = nextQuery.trim();
    // Always send the sort, including 'latest': the server applies whatever
    // sort is requested, and omitting 'latest' would leave the dropdown
    // describing an order the list is not actually in.
    if (nextSort) params.sort = nextSort;
    router.get('/store', params, { preserveState: true, preserveScroll: true, replace: true });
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
    router.get('/store', {}, { preserveState: true, preserveScroll: true, replace: true });
  };

  // Announcement for the results live region (below). It includes the query
  // and the sort so the text changes on every search/sort visit that changes
  // the results — a bare count would stay silent when only the order changed.
  const resultAnnouncement = !isFiltering
    ? ''
    : `${products.total} ${products.total === 1 ? 'product' : 'products'} found${
        filters.q ? ` for "${filters.q}"` : ''
      }, sorted ${SORT_ANNOUNCEMENTS[filters.sort] || SORT_ANNOUNCEMENTS.latest}`;

  return (
    <App
      hero={
        <PageBanner
          eyebrow="Hardware & Field Equipment"
          title="EINEVA Marketplace"
          subtitle="GPS/IoT tracking hardware, fuel sensors, hardened workstations, secured comms, and field gear we deploy and trust."
        />
      }
    >
      <Head
        title="EINEVA Marketplace | GPS Trackers, Sensors & Field Gear"
        description="Industrial GPS/IoT tracking hardware, fuel sensors, hardened workstations, secured handsets, and lab hardware from EINEVA Labs."
      >
        <link rel="canonical" href="https://eineva.co.zw/store" />
        <meta property="og:url" content="https://eineva.co.zw/store" />
        <meta property="og:title" content="EINEVA Marketplace - EINEVA Labs" />
        <meta property="og:description" content="Tracking hardware, field gear, hardened workstations, and lab equipment deployed and trusted by EINEVA Labs." />
        <meta property="og:image" content="https://eineva.co.zw/assets/images/og/og-store.png" />
      </Head>

      <div
        className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4"
        style={{ marginBottom: '2rem', marginTop: '1.5rem' }}
      >
        <form onSubmit={handleSubmit} className="flex flex-1 flex-wrap items-center gap-2" role="search" aria-label="Search marketplace">
          <div className="relative flex-1" style={{ minWidth: 220, maxWidth: 420 }}>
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
              placeholder="Search hardware, sensors, workstations…"
              style={{ paddingLeft: 36 }}
              aria-label="Search products"
            />
          </div>
          <Button type="submit" variant="secondary">Search</Button>
          {isFiltering && (
            <Button type="button" variant="ghost" onClick={clearFilters}>
              <X size={14} aria-hidden="true" className="mr-1" />
              Clear
            </Button>
          )}
        </form>

        {/* Sort only controls the product list. On the category-grid view
            (products === null, no list rendered) it is hidden so it never
            describes a view it does not control. */}
        {isFiltering && (
          <div className="flex items-center gap-2">
            <label htmlFor="store-sort" style={{ fontSize: '0.82rem', color: 'var(--color-text-dim)', fontFamily: 'var(--font-mono)' }}>
              Sort:
            </label>
            <select
              id="store-sort"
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
        )}
      </div>

      {/* Persistent polite live region around the results area. It stays
          mounted across the category-grid/product-list switch, so the
          visually-hidden count below is announced after every search/sort
          visit; the swapping content itself is muted (aria-live="off") so
          only the count is read out, not the whole grid. */}
      <div aria-live="polite">
        <p className="sr-only" aria-atomic="true">
          {resultAnnouncement}
        </p>
        {isFiltering ? (
          <div aria-live="off">
            <div className="product-grid">
              {products.data.length === 0 ? (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', background: 'var(--color-bg-card)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--color-border)' }}>
                  <p style={{ color: 'var(--color-text-dim)', fontFamily: 'var(--font-mono)', marginBottom: '1rem' }}>
                    No products matched your search{filters.q ? ` "${filters.q}"` : ''}.
                  </p>
                  <Button variant="outline" onClick={clearFilters}>Browse all categories</Button>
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
                        {/* Styled span, not a nested <button>: the whole card
                            is the single link and single tab stop, and a real
                            button inside the link would be invalid HTML.
                            buttonVariants + data-slot give the span the exact
                            classes and CSS hooks the Button had. */}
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
          </div>
        ) : (
          <div className="category-grid" aria-live="off">
            {entries.length === 0 && (
              <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--color-bg-card)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--color-border)' }}>
                <p style={{ color: 'var(--color-text-dim)', fontFamily: 'var(--font-mono)' }}>The store is being stocked. Check back soon.</p>
              </div>
            )}
            {entries.map(([name, count]) => (
              <Link key={name} href={`/store/category/${encodeURIComponent(name)}`} className="category-card">
                <div className="category-preview">
                  {previews?.[name] ? (
                    <img src={previews[name]} alt="" loading="lazy" />
                  ) : (
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                  )}
                </div>
                <h2 className="category-name">{name}</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-dim)', marginBottom: '1rem' }}>{CATEGORY_DESCRIPTIONS[name] || 'Explore items in this category.'}</p>
                <span className="category-count">{count} {count === 1 ? 'item' : 'items'}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </App>
  );
}
