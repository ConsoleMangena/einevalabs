import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';

const CATEGORY_DESCRIPTIONS = {
  Workstations: 'Hardened laptops for field and lab use.',
  Comms: 'Secured handsets for sensitive conversations.',
  'Apparel & Accessories': 'EINEVA Labs apparel, drinkware, and desk gear.',
  'Lab Hardware': 'Prototyping boards and network gear.',
};

export default function ProductsIndex({ categories, previews }) {
  const entries = Object.entries(categories || {});

  return (
    <App>
      <Head
        title="EINEVA Marketplace"
        description="Hardened workstations, secured handsets, lab prototyping hardware, and apparel for security engineers, software developers, and creators."
      >
        <link rel="canonical" href="https://eineva.co.zw/store" />
        <meta property="og:url" content="https://eineva.co.zw/store" />
        <meta property="og:title" content="EINEVA Marketplace - EINEVA Labs" />
        <meta property="og:description" content="Gear we build on and trust in our own lab." />
        <meta property="og:image" content="https://eineva.co.zw/assets/images/og/og-store.png" />
      </Head>

      <div className="store-hero">
        <h1 className="page-title">EINEVA Marketplace</h1>
        <p className="page-sub">Gear we build on and trust in our own lab. Hardened workstations, secured handsets, prototyping hardware, and apparel for security engineers, software developers, and creators.</p>
      </div>

      <div className="category-grid">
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
    </App>
  );
}
