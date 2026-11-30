import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';
import { Button } from '@/components/ui/button';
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

      <div className="logo">
        <img src="/assets/logo/einevalabs.png" alt="EINEVA Labs" width="150" height="150" loading="eager" style={{ maxWidth: '100%', height: 'auto', display: 'inline-block' }} />
      </div>
      <h1 className="page-title">Our Projects</h1>
      <p className="page-sub">EINEVA Labs builds software products to address specific security and operational challenges, using artificial intelligence, blockchain, and 3D visualisation. Each project below is tagged with the team that owns it.</p>

      <div className="projects-grid" style={{ marginBottom: 'var(--section-gap)' }}>
        <div className="row g-4">
          <div className="col-lg-6">
            <Card className="project-card h-100" style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}>
              <div className="project-header">
                <img src="/assets/images/logos/sitesurveyor.jpeg" alt="SiteSurveyor for Engineers logo" className="project-logo" width="80" height="80" loading="lazy" />
                <div>
                  <h2 className="project-title">SiteSurveyor Framework</h2>
                  <p className="project-tagline">AI Automation &amp; Solana Blockchain for Surveying Systems</p>
                </div>
                <span className="dept-tag" data-dept="software">Software</span>
              </div>
              <p className="project-desc">A framework for surveying systems. Built with Rust, WebAssembly, and Tauri, it integrates OpenClaw AI for automation and the Solana blockchain for secure records.</p>
              <Link href="/projects/sitesurveyor" className="project-link">View SiteSurveyor details &rarr;</Link>
              <a href="https://sitesurveyor.tech" className="project-link" target="_blank" rel="noopener">Visit sitesurveyor.tech &#8599;</a>
            </Card>
          </div>
        </div>
      </div>

      <div className="mv-section" style={{ marginBottom: 'var(--section-gap)' }}>
        <h2 className="section-title">Open Source Commitment</h2>
        <div className="row g-4 justify-content-center">
          <div className="col-md-8">
            <Card className="mv-card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <div className="mv-icon" style={{ margin: '0 auto 1.5rem' }} aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25Z"/></svg>
              </div>
              <p className="mv-label">Open Source</p>
              <p style={{ marginBottom: '2rem' }}>
                Our core frameworks are open source. We encourage developers and security researchers to audit our code, contribute to the repositories, and adapt the tools for their own environments.
              </p>
              <Button asChild variant="secondary">
                <a href="https://github.com/einevalabs" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" style={{ fill: 'currentColor' }}><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                  Follow us on GitHub
                </a>
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </App>
  );
}
