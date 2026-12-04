import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import App from '@/Layouts/App';
import { Card } from '@/components/ui/card';

export default function Projects() {
  return (
    <App>
      <Head
        title="Projects - EINEVA Labs | Software, Security & Visualisation"
        description="Explore projects by EINEVA Labs: SiteSurveyor for Engineers, built by our software engineers using AI and blockchain."
      >
        <link rel="canonical" href="https://eineva.co.zw/projects" />
        <meta property="og:url" content="https://eineva.co.zw/projects" />
        <meta property="og:title" content="Projects - EINEVA Labs | Software, Security & Visualisation" />
        <meta property="og:description" content="Explore projects by EINEVA Labs - including SiteSurveyor for Engineers, with Personal and Enterprise accounts." />
        <meta property="og:image" content="https://eineva.co.zw/assets/images/og/og-projects.png" />
      </Head>

      <p className="m-eyebrow" style={{ marginBottom: '1.25rem' }}>Innovation &amp; products</p>
      <h1 className="page-title">Our Projects</h1>
      <p className="page-sub">EINEVA Labs builds software products to address specific security and operational challenges, using artificial intelligence, blockchain, and 3D visualisation. Each project below is tagged with the team that owns it.</p>

      <div className="projects-grid">
        <Card className="project-card">
          <div className="project-header">
            <img src="/assets/images/logos/sitesurveyor.jpeg" alt="SiteSurveyor for Engineers logo" className="project-logo" width="80" height="80" loading="lazy" />
            <div style={{ minWidth: 0 }}>
              <h2 className="project-title">SiteSurveyor Framework</h2>
              <p className="project-tagline">AI Automation &amp; Solana Blockchain for Surveying Systems</p>
            </div>
            <span className="dept-tag" data-dept="software">Software</span>
          </div>

          <p className="project-desc">A framework for surveying systems. Built with Rust, WebAssembly, and Tauri, it integrates OpenClaw AI for automation and the Solana blockchain for secure records.</p>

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

      <section className="m-split m-full" style={{ borderTop: 'var(--hairline)', borderBottom: 'var(--hairline)', marginTop: 'var(--section-gap)' }}>
        <div>
          <p className="m-eyebrow" style={{ marginBottom: '1.25rem' }}>Open source commitment</p>
          <h2 className="m-h2" style={{ marginBottom: '1.25rem' }}>The lab audits in the open.</h2>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '1rem', lineHeight: 1.65, maxWidth: '52ch' }}>
            Our core frameworks are open source. We encourage developers and security researchers to audit our
            code, contribute to the repositories, and adapt the tools for their own environments.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: '1.5rem', background: 'var(--color-bg-sunken)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="mv-icon" style={{ margin: 0 }} aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>
            </div>
            <div>
              <p className="mv-label" style={{ margin: 0 }}>MIT licensed</p>
              <p style={{ margin: 0, color: 'var(--color-text-dim)', fontSize: '0.9rem' }}>github.com/einevalabs</p>
            </div>
          </div>
          <a href="https://github.com/einevalabs" target="_blank" rel="noopener" className="m-pill">
            Follow us on GitHub
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>
      </section>
    </App>
  );
}
