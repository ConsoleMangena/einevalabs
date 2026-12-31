import { lazy, Suspense } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import App from '@/Layouts/App';
import {
  CodeIcon,
  MapGridIcon,
  PulseIcon,
  SatelliteIcon,
  ShieldIcon,
} from '@/components/BrandIcons';
import { PACKAGES, PILLARS, SITE } from '@/data/businessPlan';

const HeroField = lazy(() => import('@/components/HeroField'));

const PILLAR_ICONS = {
  software: CodeIcon,
  cyber: ShieldIcon,
  gis: MapGridIcon,
  remote_sensing: SatelliteIcon,
  tracking: PulseIcon,
};

const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.company,
  url: 'https://eineva.co.zw/',
  logo: 'https://eineva.co.zw/assets/logo/logo-full.png',
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phoneHref,
  address: { '@type': 'PostalAddress', addressCountry: 'ZW' },
  sameAs: [
    'https://www.linkedin.com/in/consolemangena404/',
    'https://www.facebook.com/einevalabs/',
    'https://github.com/einevalabs',
  ],
};

function HomeBanner() {
  return (
    <section className="el-home-hero" aria-label="Introduction">
      <Suspense fallback={null}>
        <HeroField />
      </Suspense>
      <div className="el-home-hero-glow" aria-hidden="true" />

      <div className="el-home-hero-inner">
        <div>
          <p className="el-banner-eyebrow">
            <span className="el-dot el-dot--live" aria-hidden="true" />
            {SITE.positioning} · {SITE.location}
          </p>

          <h1 className="el-home-hero-title">
            Secure Systems.<br />
            <em>Spatial</em> Intelligence.
          </h1>

          <p className="el-home-hero-sub">{SITE.description}</p>

          <div className="el-home-hero-actions">
            <Link href="/contact" className="el-btn-crimson">
              Start a Project
              <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <Link href="/services" className="el-btn-ghost-dark">
              Explore Services
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="el-hero-emblem" aria-hidden="true">
          <img src="/assets/logo/logo-mark-dark.png" alt="" width="196" height="196" loading="eager" />
          <span className="el-hero-emblem-tag">Global Reach</span>
        </div>
      </div>

      <nav className="el-home-strip" aria-label="Core disciplines">
        <div className="el-home-strip-inner">
          {PILLARS.map((d) => (
            <Link key={d.slug} href={`/services#${d.id}`} className="el-home-strip-item">
              <span className="el-home-strip-num">{d.n}</span>
              <span>{d.title}</span>
            </Link>
          ))}
        </div>
      </nav>
    </section>
  );
}

export default function Home({ latestPosts = [], featuredProducts = [] }) {
  const news = useForm({ email: '', botcheck: '' });
  const subscribe = (e) => {
    e.preventDefault();
    news.post('/newsletter/subscribe', {
      preserveScroll: true,
      onSuccess: () => news.reset(),
    });
  };

  return (
    <App hero={<HomeBanner />} flush>
      <Head
        title="EINEVA Labs | Technology & Geospatial Company in Zimbabwe"
        description={SITE.description}
      >
        <link rel="canonical" href="https://eineva.co.zw/" />
        <meta property="og:url" content="https://eineva.co.zw/" />
        <meta property="og:title" content="EINEVA Labs | Technology & Geospatial Company" />
        <meta property="og:description" content={SITE.description} />
        <meta property="og:image" content="https://eineva.co.zw/assets/images/og-share.png" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }} />
      </Head>

      {/* Five Core Services (clean 3x2 grid) */}
      <div className="m-section-head m-full">
        <div>
          <p className="m-eyebrow" style={{ marginBottom: '0.75rem' }}>What We Do</p>
          <h2 className="m-h2">Five disciplines. One team.</h2>
        </div>
        <Link href="/services" className="m-pill">
          All services
          <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </div>

      <section className="m-full grid md:grid-cols-2 lg:grid-cols-3" style={{ borderLeft: 'var(--hairline)' }}>
        {PILLARS.map((d) => {
          const Icon = PILLAR_ICONS[d.slug] || CodeIcon;
          return (
            <article className="m-cell" key={d.slug}>
              <div className="m-celltop" style={{ marginBottom: '1.25rem' }}>
                <span className="m-iconbadge">
                  <Icon size={22} />
                </span>
                <span className="m-cellnum">{d.n}</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '0.55rem' }}>
                {d.title}
              </h3>
              <p style={{ marginBottom: '1.25rem' }}>{d.shortText}</p>
              <Link
                href={`/services#${d.id}`}
                className="inline-flex items-center gap-2 text-[0.86rem] font-semibold no-underline"
                style={{ color: 'var(--color-red-bright)', marginTop: 'auto' }}
              >
                Learn more
                <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </article>
          );
        })}

        <article className="m-cell m-cell--dark">
          <div className="m-celltop" style={{ marginBottom: '1.25rem' }}>
            <span className="m-iconbadge">
              <ShieldCheck size={22} aria-hidden="true" />
            </span>
            <span className="m-cellnum">06</span>
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '0.55rem', color: '#FFFFFF' }}>
            Integrated Solutions
          </h3>
          <p style={{ marginBottom: '1.5rem' }}>
            Combine software, security, GIS, satellite analytics, and tracking inside one hardened environment built for your operations.
          </p>
          <div className="mt-auto">
            <Link
              href="/contact"
              className="el-btn-crimson"
              style={{ height: 40, width: '100%', justifyContent: 'center', fontSize: '0.86rem' }}
            >
              Talk to our team
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>

      {/* Solutions */}
      <div className="m-section-head m-full">
        <div>
          <p className="m-eyebrow" style={{ marginBottom: '0.75rem' }}>Solutions</p>
          <h2 className="m-h2">Packaged for clear outcomes.</h2>
        </div>
        <Link href="/services#packages" className="m-pill">
          View packages
          <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </div>

      <section className="m-full grid md:grid-cols-2 lg:grid-cols-3" style={{ borderLeft: 'var(--hairline)' }}>
        {PACKAGES.map((pkg) => (
          <article className="m-cell" key={pkg.slug}>
            <p className="el-pkg-sector" style={{ marginBottom: '0.6rem', color: 'var(--color-red-bright)' }}>
              {pkg.sector}
            </p>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, letterSpacing: '-0.015em', marginBottom: '0.5rem', color: 'var(--color-ink)' }}>
              {pkg.name}
            </h3>
            <p style={{ marginBottom: '1.25rem', fontSize: '0.92rem' }}>{pkg.summary}</p>
            <Link
              href={`/contact?dept=${pkg.dept}&subject=${encodeURIComponent(pkg.subject)}`}
              className="inline-flex items-center gap-2 text-[0.86rem] font-semibold no-underline"
              style={{ color: 'var(--color-ink)', marginTop: 'auto' }}
            >
              Enquire
              <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </article>
        ))}

        <article className="m-cell" style={{ background: 'var(--color-bg-sunken)' }}>
          <p className="el-pkg-sector" style={{ marginBottom: '0.6rem' }}>Custom Scope</p>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, letterSpacing: '-0.015em', marginBottom: '0.5rem', color: 'var(--color-ink)' }}>
            Need something specific?
          </h3>
          <p style={{ marginBottom: '1.25rem', fontSize: '0.92rem' }}>
            Tell us about your operations, assets, or security goals and we will scope the right build.
          </p>
          <Link
            href="/contact"
            className="m-pill"
            style={{ height: 38, alignSelf: 'flex-start', marginTop: 'auto', fontSize: '0.84rem' }}
          >
            Request a quote
            <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </article>
      </section>

      {/* Featured Open-Source Project */}
      <section className="m-split m-full" style={{ borderBottom: 'var(--hairline)' }}>
        <div>
          <p className="m-eyebrow" style={{ marginBottom: '1rem' }}>Featured Project</p>
          <h2 className="m-h2" style={{ marginBottom: '1rem' }}>SiteSurveyor Framework</h2>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '1rem', lineHeight: 1.65, marginBottom: '1.75rem', maxWidth: '50ch' }}>
            An open-source surveying framework built with Rust, WebAssembly, and Tauri, combining offline-first field capture, AI automation, and Solana-backed record integrity.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/projects/sitesurveyor" className="m-pill">
              Explore SiteSurveyor
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <a href="https://sitesurveyor.tech" target="_blank" rel="noopener" className="m-pill m-pill--ghost">
              sitesurveyor.tech
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            placeItems: 'center',
            background: 'var(--color-bg-sunken)',
            minHeight: 280,
          }}
        >
          <img
            src="/assets/images/logos/sitesurveyor.jpeg"
            alt="SiteSurveyor Framework logo"
            width="180"
            height="180"
            loading="lazy"
            style={{ width: 180, height: 'auto', border: 'var(--hairline)', borderRadius: 'var(--radius-md)' }}
          />
        </div>
      </section>

      {/* Featured Marketplace Hardware */}
      {featuredProducts.length > 0 && (
        <>
          <div className="m-section-head m-full">
            <div>
              <p className="m-eyebrow" style={{ marginBottom: '0.75rem' }}>Marketplace</p>
              <h2 className="m-h2">Hardware we deploy and trust.</h2>
            </div>
            <Link href="/store" className="m-pill">
              Visit marketplace
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>

          <section className="m-full grid md:grid-cols-2 lg:grid-cols-4" style={{ borderLeft: 'var(--hairline)' }}>
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/store/${product.slug}`}
                className="m-cell"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div
                  style={{
                    aspectRatio: '4 / 3',
                    overflow: 'hidden',
                    borderRadius: 'var(--radius-sm)',
                    border: 'var(--hairline)',
                    background: 'var(--color-bg-sunken)',
                    marginBottom: '1rem',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <span style={{ fontSize: '0.78rem', color: 'var(--color-text-dim)', fontFamily: 'var(--font-mono)' }}>
                      {product.category}
                    </span>
                  )}
                </div>
                <p className="el-pkg-sector" style={{ marginBottom: '0.35rem', color: 'var(--color-red-bright)' }}>
                  {product.category}
                </p>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 600, letterSpacing: '-0.015em', marginBottom: '0.6rem', color: 'var(--color-ink)' }}>
                  {product.name}
                </h3>
                <p style={{ marginTop: 'auto', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-ink)' }}>
                  {product.purchasable ? `$${product.formatted_price}` : 'Price on request'}
                </p>
              </Link>
            ))}
          </section>
        </>
      )}

      {/* Latest Field Notes */}
      {latestPosts.length > 0 && (
        <>
          <div className="m-section-head m-full">
            <div>
              <p className="m-eyebrow" style={{ marginBottom: '0.75rem' }}>Field Notes</p>
              <h2 className="m-h2">Latest from the blog.</h2>
            </div>
            <Link href="/blog" className="m-pill">
              All articles
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>

          <section className="m-full grid md:grid-cols-2 lg:grid-cols-3" style={{ borderLeft: 'var(--hairline)' }}>
            {latestPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="m-cell"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-dim)', marginBottom: '0.6rem' }}>
                  <time dateTime={post.published_at}>{post.published_at_human}</time>
                </p>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600, letterSpacing: '-0.015em', marginBottom: '0.55rem', color: 'var(--color-ink)' }}>
                  {post.title}
                </h3>
                <p style={{ marginBottom: '1.25rem', fontSize: '0.9rem', color: 'var(--color-text-dim)' }}>
                  {post.excerpt}
                </p>
                <span
                  className="inline-flex items-center gap-2 text-[0.86rem] font-semibold"
                  style={{ color: 'var(--color-red-bright)', marginTop: 'auto' }}
                >
                  Read article
                  <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </section>
        </>
      )}

      {/* CTA Band */}
      <section className="m-full" style={{ borderBottom: 'var(--hairline)' }}>
        <div className="m-quote" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
          <div style={{ maxWidth: '58ch' }}>
            Ready for secure, real-time visibility over your operations and assets?
            <footer>Serving organizations worldwide</footer>
          </div>
          <Link
            href="/contact"
            className="m-cta m-cta--ink"
            style={{ height: 46, padding: '0 1.5rem', borderRadius: 'var(--radius-md)', flexShrink: 0 }}
          >
            Start a conversation
            <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="m-band--sunken m-full">
        <div className="m-pad mx-auto grid max-w-[1240px] items-end gap-10 lg:grid-cols-2">
          <div>
            <p className="m-eyebrow" style={{ marginBottom: '0.85rem' }}>Newsletter</p>
            <h2 className="m-h2">Stay informed.</h2>
            <p style={{ marginTop: '0.75rem', maxWidth: '42ch', color: 'var(--color-text-dim)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Updates on our software, security research, and geospatial work. No spam.
            </p>
          </div>
          <div className="w-full">
            <form onSubmit={subscribe} aria-label="Subscribe to newsletter" className="flex w-full gap-0">
              <label className="sr-only" htmlFor="notify-email">Email address</label>
              <input
                id="notify-email"
                type="email"
                name="email"
                placeholder="your@email.com"
                autoComplete="email"
                required
                value={news.data.email}
                onChange={(e) => news.setData('email', e.target.value)}
                aria-invalid={news.errors.email ? true : undefined}
                aria-describedby={news.errors.email ? 'notify-email-error' : undefined}
                className="min-w-0 flex-1 border-0 border-b px-0 py-3 text-[0.95rem] outline-none"
                style={{
                  background: 'transparent',
                  borderBottomColor: 'var(--color-border-hover)',
                  color: 'var(--color-text)',
                }}
              />
              <input type="checkbox" name="botcheck" className="hp-field" readOnly tabIndex={-1} aria-hidden="true" />
              <button type="submit" className="m-cta m-cta--red" disabled={news.processing}>
                {news.processing ? 'Subscribing…' : 'Subscribe'}
                <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </form>
            {news.errors.email && (
              <p id="notify-email-error" role="alert" className="text-sm" style={{ color: 'var(--color-red-bright)', marginTop: '0.75rem', marginBottom: 0 }}>
                {news.errors.email}
              </p>
            )}
            {news.wasSuccessful && (
              <p role="status" className="text-sm" style={{ marginTop: '0.75rem', marginBottom: 0, color: 'var(--color-text-dim)' }}>
                Subscribed — you are on the list.
              </p>
            )}
          </div>
        </div>
      </section>
    </App>
  );
}
