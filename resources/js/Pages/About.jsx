import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';
import { Card } from '@/components/ui/card';

const STATS = [
  ['software', '2', 'Products Shipped'],
  ['three_d', '100%', 'Authorised Work'],
  ['cyber', '3', 'Practices'],
  [null, 'ZW', 'Based In'],
];

const PRINCIPLES = [
  ['M11.42 15.17L17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.665-4.665M18.75 10.5h.008v.008h-.008V10.5zm-15-7.5l4.665 4.665m0 0a1.5 1.5 0 0 1 0 2.121l-3 3a1.5 1.5 0 0 1-2.121 0l-3-3a1.5 1.5 0 0 1 0-2.121l3-3a1.5 1.5 0 0 1 2.121 0h.008z', 'Investigate, Build, Show', 'We find the weakness with authorised offensive testing, build the fix rather than only recommending it, then render the result so the people who own the system can see exactly what changed.'],
  ['M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z', 'Authorised & Scoped', 'No engagement starts without written permission, a verified scope, and agreed rules of engagement. We work inside those boundaries at all times.'],
  ['M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z', 'Responsible Disclosure', 'We report findings to the client first and support them through remediation. We do not sell access, hold data hostage, or build tools meant to cause harm.'],
];

const JOURNEY = [
  ['Research & Foundation', "Defining the vision, researching Africa's unique cybersecurity landscape, and laying the groundwork for the lab."],
  ['Building Capability', 'Authorised offensive security and red teaming alongside defensive monitoring and incident response; software and product engineering; and immersive CGI & film and frontend development.'],
  ['Shipping Products', 'Turning that capability into our own tools rather than only client work. SiteSurveyor is live, and it is how we test our own methods.'],
  ['Full Operations', 'Open for engagements across Southern Africa, with pilots run alongside delivery so the methods keep improving under real conditions.'],
];

function SectionIcon({ d }) {
  return (
    <div className="mv-icon" aria-hidden="true">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
    </div>
  );
}

export default function About() {
  return (
    <App>
      <Head
        title="About - EINEVA Labs | Technology Research Lab"
        description="EINEVA Labs is a technology research lab in Gweru, Zimbabwe. We investigate complex systems, build what should exist, and make it all visible — across software engineering, immersive CGI & film, frontend development, and cybersecurity."
      >
        <link rel="canonical" href="https://eineva.co.zw/about" />
        <meta property="og:url" content="https://eineva.co.zw/about" />
        <meta property="og:title" content="About - EINEVA Labs | Technology Research Lab" />
        <meta property="og:description" content="A technology research lab in Gweru, Zimbabwe. We investigate complex systems, build what should exist, and make it all visible." />
      </Head>

      {/* Hero panel */}
      <div className="hero-section" style={{ background: 'var(--color-bg-sunken)', border: '1px solid var(--color-border)', borderRadius: 16, padding: '2.5rem' }}>
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <div className="hero-badge">About Us</div>
            <h1 className="page-title" style={{ textAlign: 'left' }}>About EINEVA Labs</h1>
            <p style={{ fontSize: '1.05rem', color: 'var(--color-text-dim)' }}>
              We are a technology research lab in Gweru, Zimbabwe. We investigate complex systems, build
              what should exist, and make it all visible. That work covers software engineering,
              immersive CGI &amp; film, frontend development, and cybersecurity. Startups, businesses, public institutions and
              independent developers draw on every part of it.
            </p>
            <p style={{ fontSize: '1.05rem', color: 'var(--color-text-dim)' }}>
              These capabilities sit together because the hard problems straddle them. A breach nobody
              understands does not get fixed. A system that is never visualised does not get adopted. An
              explanation not built on a real finding is just decoration. Most engagements need more than
              one of these, which is the entire reason for the structure.
            </p>
            <p style={{ fontSize: '1.05rem', color: 'var(--color-text-dim)', marginBottom: 0 }}>
              None of it changes how we work. Every engagement is authorised in writing, scoped in advance,
              and bounded by agreed rules. Those are conditions, not optional extras. And every
              offensive technique we use to prove a weakness is the same technique we then use to close it.
            </p>
          </div>
          <div className="col-lg-5 text-center">
            <div className="hero-logo">
              <img src="/assets/logo/einevalabs.png" alt="EINEVA Labs" width="150" height="150" loading="eager" style={{ maxWidth: '100%', height: 'auto', display: 'inline-block' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="row g-3" style={{ margin: 'var(--section-gap) 0' }}>
        {STATS.map(([dept, num, label]) => (
          <div className="col-6 col-md-3" key={label}>
            <Card className={`stat-card${dept ? ' dept-block' : ''}`} data-dept={dept || undefined}>
              <div className="stat-number">{num}</div>
              <div className="stat-label">{label}</div>
            </Card>
          </div>
        ))}
      </div>

      {/* Mission & Vision */}
      <h2 className="section-title">Mission &amp; Vision</h2>
      <div className="row g-4" style={{ marginBottom: 'var(--section-gap)' }}>
        <div className="col-md-6">
          <Card className="mv-card h-100">
            <SectionIcon d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5" />
            <p className="mv-label">Our Mission</p>
            <p style={{ marginBottom: 0 }}>
              To put high-quality security research, engineering and technical expertise where it matters
              most. Secure, well-built and clearly explained systems should be available to Africa's
              products, infrastructure and institutions, not only to the ones who can afford a
              large vendor.
            </p>
          </Card>
        </div>
        <div className="col-md-6">
          <Card className="mv-card h-100">
            <SectionIcon d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
            <p className="mv-label">Our Vision</p>
            <p style={{ marginBottom: 0 }}>
              A digitally capable Africa where organisations of any size can build secure software,
              verify it properly and explain it clearly, with world-class research, tools and
              talent available locally, and applied globally.
            </p>
          </Card>
        </div>
      </div>

      {/* How We Work */}
      <h2 className="section-title">How We Work</h2>
      <div className="row g-4" style={{ marginBottom: '1.75rem' }}>
        {PRINCIPLES.map(([icon, label, text]) => (
          <div className="col-md-4" key={label}>
            <Card className="mv-card h-100">
              <SectionIcon d={icon} />
              <p className="mv-label">{label}</p>
              <p style={{ marginBottom: 0 }}>{text}</p>
            </Card>
          </div>
        ))}
      </div>
      <p style={{ color: 'var(--color-text-dim)', fontSize: '0.95rem', margin: '0 0 var(--section-gap)', textAlign: 'center' }}>
        The full detail sits in our <Link href="/ethics">ethics &amp; responsible security policy</Link>.
      </p>

      {/* Journey timeline */}
      <h2 className="section-title">Our Journey</h2>
      <div className="relative mx-auto w-full max-w-[760px] pl-10" style={{ marginBottom: 'var(--section-gap)' }}>
        <span className="absolute left-4 top-2 bottom-2 w-0.5 bg-border" aria-hidden="true" />
        {JOURNEY.map(([h, p], i) => (
          <div className="relative pb-5 last:pb-0" key={h}>
            <span
              aria-hidden="true"
              className="absolute -left-10 top-0.5 flex size-8 items-center justify-center rounded-full bg-primary! text-sm font-bold text-primary-foreground shadow-sm!"
            >
              {i + 1}
            </span>
            <Card className="p-5" style={{ borderRadius: 'var(--radius-lg)' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--color-heading)' }}>{h}</h4>
              <p style={{ marginBottom: 0, color: 'var(--color-text-dim)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                {i === 2 ? (<>{'Turning that capability into our own tools rather than only client work. '}<a href="https://sitesurveyor.tech" target="_blank" rel="noopener">SiteSurveyor</a>{' is live, and it is how we test our own methods.'}</>) : p}
              </p>
            </Card>
          </div>
        ))}
      </div>
    </App>
  );
}
