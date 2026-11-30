import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';

export default function SiteSurveyor() {
  return (
    <App>
      <Head
        title="SiteSurveyor Framework - EINEVA Labs"
        description="SiteSurveyor Framework - A complete toolset for surveyors combining Tauri cross-platform performance, Solana blockchain integration, and OpenClaw AI automation."
      >
        <link rel="canonical" href="https://eineva.co.zw/sitesurveyor" />
        <meta property="og:url" content="https://eineva.co.zw/sitesurveyor" />
        <meta property="og:title" content="SiteSurveyor Framework - EINEVA Labs" />
        <meta property="og:description" content="A complete framework for developing surveying systems with OpenClaw AI automation and Solana blockchain, built with Rust, Tauri, and WebAssembly." />
        <meta property="og:image" content="https://eineva.co.zw/assets/images/og/og-projects.png" />
      </Head>

      {/* Product Hero */}
      <div className="product-hero">
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <h1 className="page-title">SiteSurveyor Framework</h1>
            <p className="hero-desc">
              <strong>AI Automation &amp; Solana Blockchain for Surveying Systems</strong>. SiteSurveyor is a framework for developing surveying software. It uses Tauri for cross-platform applications, the Solana blockchain for data integrity, and OpenClaw AI for automation. The framework provides tools for project planning, coordinate geometry computations, and secure file storage.
            </p>
            <div className="hero-actions" style={{ marginTop: '2rem' }}>
              <a href="https://sitesurveyor.tech" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', marginRight: '0.5rem' }} target="_blank" rel="noopener">View Site</a>
              <a href="https://github.com/ConsoleMangena/sitesurveyor-framework" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} target="_blank" rel="noopener">View on GitHub</a>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="product-hero-img">
              <img src="/assets/images/logos/sitesurveyor.jpeg" alt="SiteSurveyor for Engineers" width="180" height="180" loading="eager" />
            </div>
          </div>
        </div>
      </div>

      <div style={{ margin: '4rem 0', textAlign: 'center', color: 'var(--color-text-muted)' }}><p>No content yet.</p></div>

      <div className="status-banner">
        <div className="status-label">Open Source</div>
        <p>
          SiteSurveyor Framework is open source under the MIT license. <a href="https://github.com/ConsoleMangena/sitesurveyor-framework" target="_blank" rel="noopener">View on GitHub</a> or <Link href="/contact">get in touch</Link> with our team.
        </p>
      </div>
    </App>
  );
}
