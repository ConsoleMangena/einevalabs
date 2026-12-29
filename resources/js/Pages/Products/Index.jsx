import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';

const CATEGORY_DESCRIPTIONS = {
  'Tracking Hardware': 'Industrial GPS trackers (Teltonika, Queclink), fuel probes & CAN-bus telemetry kits.',
  'Field & Lab Hardware': 'Prototyping boards, IoT sensors, and geospatial field accessories.',
  Workstations: 'Hardened laptops configured for security, GIS, and field engineering.',
  Comms: 'Secured handsets and dual-SIM roaming gear for remote operations.',
  'Apparel & Accessories': 'EINEVA Labs apparel, drinkware, and desk gear.',
  'Lab Hardware': 'Prototyping boards, sensors, and network gear.',
};

export default function ProductsIndex({ categories, previews }) {
  const entries = Object.entries(categories || {});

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
        title="EINEVA Marketplace - Hardware, Sensors & Field Gear"
        description="Industrial GPS/IoT tracking hardware, fuel sensors, hardened workstations, secured handsets, and lab hardware from EINEVA Labs."
      >
        <link rel="canonical" href="https://eineva.co.zw/store" />
        <meta property="og:url" content="https://eineva.co.zw/store" />
        <meta property="og:title" content="EINEVA Marketplace - EINEVA Labs" />
        <meta property="og:description" content="Tracking hardware, field gear, hardened workstations, and lab equipment deployed and trusted by EINEVA Labs." />
        <meta property="og:image" content="https://eineva.co.zw/assets/images/og/og-store.png" />
      </Head>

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
