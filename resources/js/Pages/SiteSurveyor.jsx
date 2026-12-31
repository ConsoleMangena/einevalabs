import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, Cpu, HardDrive, ShieldCheck, Wrench } from 'lucide-react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SITESURVEYOR_REPO_URL } from '@/data/businessPlan';

const ARCHITECTURE = [
  {
    icon: Cpu,
    title: 'Rust, WebAssembly & Tauri Core',
    text: 'Cross-platform desktop and field execution combining native Rust performance, sandboxed WebAssembly modules, and lightweight Tauri packaging.',
  },
  {
    icon: Wrench,
    title: 'COGO & Project Planning',
    text: 'Built-in coordinate geometry computations, parcel and site planning tools, and structured project workflows tailored for surveying teams.',
  },
  {
    icon: ShieldCheck,
    title: 'Solana Record Integrity',
    text: 'Cryptographic anchoring of surveying records on Solana so field outputs preserve a verifiable, tamper-evident audit trail.',
  },
  {
    icon: HardDrive,
    title: 'Offline-First & AI Automation',
    text: 'Designed for intermittent connectivity with local-first file storage and OpenClaw AI automation to streamline repetitive survey tasks.',
  },
];

export default function SiteSurveyor() {
  return (
    <App
      hero={
        <PageBanner
          backHref="/projects"
          backLabel="Back to Projects"
          eyebrow="MIT Open Source"
          title="SiteSurveyor Framework"
          subtitle="AI automation and Solana blockchain record integrity for cross-platform surveying systems."
          action={
            <a href="https://sitesurveyor.tech" target="_blank" rel="noopener" className="el-btn-crimson" style={{ height: 42, padding: '0 1.25rem' }}>
              Visit sitesurveyor.tech
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>
          }
        />
      }
    >
      <Head
        title="SiteSurveyor Framework | EINEVA Labs Open-Source Surveying"
        description="SiteSurveyor Framework - An open-source surveying framework combining Tauri cross-platform performance, Rust & WebAssembly, Solana blockchain integrity, and OpenClaw AI automation."
      >
        <link rel="canonical" href="https://eineva.co.zw/projects/sitesurveyor" />
        <meta property="og:url" content="https://eineva.co.zw/projects/sitesurveyor" />
        <meta property="og:title" content="SiteSurveyor Framework - EINEVA Labs" />
        <meta property="og:description" content="A complete framework for developing surveying systems with OpenClaw AI automation and Solana blockchain, built with Rust, Tauri, and WebAssembly." />
        <meta property="og:image" content="https://eineva.co.zw/assets/images/og/og-projects.png" />
      </Head>

      <div className="product-hero">
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <p className="hero-desc">
              <strong>AI Automation &amp; Solana Blockchain for Surveying Systems.</strong> SiteSurveyor is a framework for building cross-platform surveying applications using Rust, WebAssembly, and Tauri, pairing coordinate geometry (COGO) computations and project planning with OpenClaw AI automation and Solana-anchored data integrity.
            </p>
            <div className="hero-actions" style={{ marginTop: '1.5rem', marginBottom: 0 }}>
              <Button asChild variant="outline">
                <a href={SITESURVEYOR_REPO_URL} target="_blank" rel="noopener">
                  View on GitHub
                </a>
              </Button>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="product-hero-img">
              <img src="/assets/images/logos/sitesurveyor.jpeg" alt="SiteSurveyor Framework logo" width="196" height="196" loading="eager" />
            </div>
          </div>
        </div>
      </div>

      <h2 className="m-h2" style={{ marginBottom: '1.5rem' }}>Framework Architecture</h2>
      <div className="row g-3" style={{ marginBottom: '3.5rem' }}>
        {ARCHITECTURE.map(({ icon: Icon, title, text }) => (
          <div className="col-md-6" key={title}>
            <Card className="mv-card h-100" style={{ padding: '1.75rem' }}>
              <div className="mv-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.75} /></div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-ink)' }}>{title}</h3>
              <p style={{ marginBottom: 0, fontSize: '0.92rem', lineHeight: 1.65 }}>{text}</p>
            </Card>
          </div>
        ))}
      </div>

      <div className="status-banner" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.25rem' }}>
        <div>
          <div className="status-label">Open Source · MIT License</div>
          <p style={{ margin: 0 }}>
            Explore the repository on{' '}
            <a href={SITESURVEYOR_REPO_URL} target="_blank" rel="noopener">GitHub</a>{' '}
            or contact our team to discuss custom web GIS &amp; field mapping integrations.
          </p>
        </div>
        <Link href="/contact?dept=gis&subject=SiteSurveyor%20%2F%20Web%20GIS%20Integration" className="m-cta m-cta--ink" style={{ height: 40, borderRadius: 'var(--radius-md)' }}>
          Discuss Integration
          <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </div>
    </App>
  );
}
