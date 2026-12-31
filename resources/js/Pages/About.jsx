import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Card } from '@/components/ui/card';
import { SITE } from '@/data/businessPlan';
import { useTheme } from '@/lib/theme';

const STATS = [
  ['software', '5', 'Core disciplines'],
  ['cyber', '100%', 'Engagements under written authorisation'],
  ['gis', 'Global', 'Delivery reach'],
  ['tracking', 'Harare, ZW', 'Headquarters'],
];

const VALUES = [
  ['Security First', 'Confidentiality, integrity, and availability are built in from the start, never added after a breach.'],
  ['Operational Clarity', 'Every map, dashboard, and alert exists to support a clear decision, not add noise.'],
  ['Engineering Rigor', 'Clean code, dependable uptime, automated backups, and open-source foundations you own.'],
  ['Global Standards', 'Engineering tailored to real-world connectivity, power, and operational environments everywhere.'],
];

export default function About() {
  const { isDark } = useTheme();

  return (
    <App
      hero={
        <PageBanner
          eyebrow="About Us"
          title="About EINEVA Labs"
          subtitle="A technology and geospatial company based in Zimbabwe, serving organizations worldwide."
        />
      }
    >
      <Head
        title="About EINEVA Labs | Tech & Geospatial Company, Zimbabwe"
        description={SITE.description}
      >
        <link rel="canonical" href="https://eineva.co.zw/about" />
        <meta property="og:url" content="https://eineva.co.zw/about" />
        <meta property="og:title" content="About - EINEVA Labs | Technology & Geospatial Company" />
        <meta property="og:description" content={SITE.description} />
      </Head>

      {/* Overview */}
      <div
        className="hero-section"
        style={{
          background: 'var(--color-bg-card)',
          border: 'var(--hairline)',
          borderRadius: 'var(--radius-md)',
          padding: 'clamp(2rem, 4vw, 3rem)',
          minHeight: 'auto',
          marginBottom: '3.5rem',
        }}
      >
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <p style={{ fontSize: '1.08rem', color: 'var(--color-ink)', fontWeight: 500, lineHeight: 1.7, marginBottom: '1rem' }}>
              We provide software engineering, cybersecurity, GIS configuration, remote sensing, and tracking systems under one roof.
            </p>
            <p style={{ fontSize: '0.98rem', color: 'var(--color-text-dim)', lineHeight: 1.7, marginBottom: 0 }}>
              Instead of juggling separate vendors for software, GPS tracking, mapping, and security, our clients get unified, security-first platforms built on proven open-source foundations.
            </p>
          </div>
          <div className="col-lg-5 text-center">
            <div
              style={{
                background: 'var(--color-bg-sunken)',
                border: 'var(--hairline)',
                padding: '1.75rem',
                display: 'inline-block',
                maxWidth: 280,
              }}
            >
              <img
                src={isDark ? '/assets/logo/logo-full-dark.png' : '/assets/logo/logo-full.png'}
                alt="EINEVA Labs: Secure Systems. Spatial Intelligence."
                width="260"
                height="306"
                loading="eager"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="row g-3" style={{ marginBottom: '4rem' }}>
        {STATS.map(([dept, num, label]) => (
          <div className="col-6 col-md-3" key={label}>
            <Card className="stat-card dept-block" data-dept={dept}>
              <div className="stat-number">{num}</div>
              <div className="stat-label">{label}</div>
            </Card>
          </div>
        ))}
      </div>

      {/* Mission & Vision */}
      <h2 className="m-h2" style={{ marginBottom: '1.5rem' }}>Mission &amp; Vision</h2>
      <div className="row g-4" style={{ marginBottom: '4rem' }}>
        <div className="col-md-6">
          <Card className="mv-card h-100" style={{ padding: '2rem', borderTop: '3px solid var(--color-red)' }}>
            <div className="mv-icon" aria-hidden="true"><ShieldCheck size={24} strokeWidth={1.6} /></div>
            <h3 className="mv-label">Our Mission</h3>
            <p style={{ marginBottom: 0, lineHeight: 1.7 }}>
              To engineer reliable software, hardened security architectures, custom GIS environments, and integrated remote sensing and tracking systems that turn complex data into clear, protected decisions.
            </p>
          </Card>
        </div>
        <div className="col-md-6">
          <Card className="mv-card h-100" style={{ padding: '2rem', borderTop: '3px solid var(--color-ink)' }}>
            <div className="mv-icon" aria-hidden="true"><ShieldCheck size={24} strokeWidth={1.6} /></div>
            <h3 className="mv-label">Our Vision</h3>
            <p style={{ marginBottom: 0, lineHeight: 1.7 }}>
              To become a premier technology and geospatial intelligence partner worldwide, recognized for secure-by-design platforms that give organizations real-time visibility over their digital and physical worlds.
            </p>
          </Card>
        </div>
      </div>

      {/* Core Values */}
      <h2 className="m-h2" style={{ marginBottom: '1.5rem' }}>Core Values</h2>
      <div className="row g-3" style={{ marginBottom: '4rem' }}>
        {VALUES.map(([title, desc], i) => (
          <div className="col-md-6 col-lg-3" key={title}>
            <Card className="mv-card h-100" style={{ padding: '1.5rem' }}>
              <span className="el-sector-num" style={{ display: 'block', marginBottom: '0.75rem' }}>0{i + 1}</span>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-ink)' }}>{title}</h3>
              <p style={{ marginBottom: 0, fontSize: '0.9rem', lineHeight: 1.6 }}>{desc}</p>
            </Card>
          </div>
        ))}
      </div>

      <div className="status-banner" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.25rem' }}>
        <div>
          <div className="status-label">Trust &amp; Compliance</div>
          <p style={{ margin: 0 }}>Read our <Link href="/ethics">ethics &amp; responsible security policy</Link> and <Link href="/privacy">privacy notice</Link>.</p>
        </div>
        <Link href="/contact" className="m-cta m-cta--ink" style={{ height: 42, borderRadius: 'var(--radius-md)' }}>
          Contact Us
          <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </div>
    </App>
  );
}
