import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Card } from '@/components/ui/card';
import { SITE } from '@/data/businessPlan';

export default function Projects() {
  return (
    <App
      hero={
        <PageBanner
          eyebrow="Projects"
          title="Our Projects"
          subtitle="Tools and platforms we build to solve real surveying, geospatial, and engineering challenges."
          action={
            <a href="https://github.com/einevalabs" target="_blank" rel="noopener" className="el-btn-ghost-dark" style={{ height: 42 }}>
              GitHub
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>
          }
        />
      }
    >
      <Head
        title="Projects - EINEVA Labs | Technology & Geospatial Systems"
        description={SITE.description}
      >
        <link rel="canonical" href="https://eineva.co.zw/projects" />
        <meta property="og:url" content="https://eineva.co.zw/projects" />
        <meta property="og:title" content="Projects - EINEVA Labs" />
        <meta property="og:description" content="Explore open-source and engineering projects by EINEVA Labs, including SiteSurveyor Framework." />
        <meta property="og:image" content="https://eineva.co.zw/assets/images/og/og-projects.png" />
      </Head>

      <div className="projects-grid">
        <Card className="project-card" style={{ padding: '2rem' }}>
          <div className="project-header">
            <img src="/assets/images/logos/sitesurveyor.jpeg" alt="SiteSurveyor Framework logo" className="project-logo" width="76" height="76" loading="lazy" />
            <div style={{ minWidth: 0, flex: 1 }}>
              <h2 className="project-title">SiteSurveyor Framework</h2>
              <p className="project-tagline">AI Automation &amp; Solana Blockchain for Surveying Systems</p>
            </div>
            <span className="dept-tag" data-dept="software">Open Source</span>
          </div>

          <p className="project-desc" style={{ marginTop: '1rem', maxWidth: '68ch' }}>
            An MIT-licensed framework for building surveying software with Rust, WebAssembly, and Tauri, integrating OpenClaw AI automation, offline-first capture, and Solana blockchain record integrity.
          </p>

          <div className="project-actions">
            <Link href="/projects/sitesurveyor" className="m-pill">
              View SiteSurveyor
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <a href="https://sitesurveyor.tech" className="m-pill m-pill--ghost" target="_blank" rel="noopener">
              sitesurveyor.tech
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </Card>
      </div>

      <section className="m-split m-full" style={{ borderTop: 'var(--hairline)', borderBottom: 'var(--hairline)' }}>
        <div>
          <p className="m-eyebrow" style={{ marginBottom: '1rem' }}>Open Source</p>
          <h2 className="m-h2" style={{ marginBottom: '1rem' }}>Built in the open.</h2>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '1rem', lineHeight: 1.65, maxWidth: '50ch' }}>
            We publish core frameworks under MIT so developers and security researchers can inspect, audit, and adapt them.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: '1.25rem', background: 'var(--color-bg-sunken)' }}>
          <div>
            <p className="mv-label" style={{ margin: 0, color: 'var(--color-red)' }}>MIT licensed</p>
            <p style={{ margin: '0.25rem 0 0', color: 'var(--color-ink)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>github.com/einevalabs</p>
          </div>
          <a href="https://github.com/einevalabs" target="_blank" rel="noopener" className="m-cta m-cta--ink" style={{ height: 42, borderRadius: 'var(--radius-md)' }}>
            View GitHub
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>
      </section>
    </App>
  );
}
