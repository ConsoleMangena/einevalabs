import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import App from '@/Layouts/App';
import HeroField from '@/components/HeroField';
import {
  BuildIcon,
  CodeIcon,
  Mark,
  PulseIcon,
  RadarIcon,
  RenderIcon,
  RespondIcon,
  ScopeIcon,
  ShieldIcon,
} from '@/components/BrandIcons';

/* Logo wall, served from public/assets/tech so the home page makes no
   third-party request. */
const TECH = [
  ['/assets/tech/rust.svg', 'Rust'],
  ['/assets/tech/go.svg', 'Go'],
  ['/assets/tech/python.svg', 'Python'],
  ['/assets/tech/php.svg', 'PHP'],
  ['/assets/tech/laravel.svg', 'Laravel'],
  ['/assets/tech/typescript.svg', 'TypeScript'],
  ['/assets/tech/threejs.svg', 'Three.js'],
  ['/assets/tech/blender.svg', 'Blender'],
  ['/assets/tech/tauri.svg', 'Tauri'],
  ['/assets/tech/solana.svg', 'Solana'],
  ['/assets/tech/solidity.svg', 'Solidity'],
  ['/assets/tech/webassembly.svg', 'WebAssembly'],
  ['/assets/tech/docker.svg', 'Docker'],
  ['/assets/tech/kubernetes.svg', 'Kubernetes'],
  ['/assets/tech/aws.svg', 'AWS'],
  ['/assets/tech/kali-linux.svg', 'Kali Linux'],
];

const DEPTS = [
  {
    id: 'dept-software',
    n: '01',
    label: 'Software Engineering',
    icon: CodeIcon,
    text: 'Custom applications, APIs and products, from the first prototype through to handover and maintenance. SiteSurveyor is this team, shipping.',
  },
  {
    id: 'dept-3d',
    n: '02',
    label: 'Immersive CGI & Film',
    icon: RenderIcon,
    text: 'CGI and VFX, 3D and 2D animation, films, virtual and augmented reality, and the frontend that carries it all. Attack paths, architectures and datasets rendered so people can actually see them.',
  },
  {
    id: 'dept-cyber',
    n: '03',
    label: 'Cybersecurity',
    icon: ShieldIcon,
    text: 'Authorised penetration testing and red teaming on one side; continuous monitoring, detection engineering, hardening and incident response on the other. Security is two-sided, and we work both sides.',
  },
];

const STEPS = [
  ['1', 'Assess & Identify', 'We map the system, the threats and the gaps before proposing any fix.', ScopeIcon],
  ['2', 'Build & Protect', 'We build what should exist and close what should not, with the teams that own it.', BuildIcon],
  ['3', 'Monitor & Detect', 'Continuous monitoring and detection engineering so a fix stays fixed.', PulseIcon],
  ['4', 'Respond & Explain', 'Incident response, then the explanation that makes the change legible to everyone.', RespondIcon],
];

const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'EINEVA Labs',
  url: 'https://eineva.co.zw/',
  logo: 'https://eineva.co.zw/assets/logo/einevalabs.png',
  description:
    'EINEVA Labs is a technology research lab. We investigate complex systems, build what should exist, and make it all visible, across software engineering, immersive CGI & film, and cybersecurity.',
  email: 'info@eineva.co.zw',
  telephone: '+263789575175',
  address: { '@type': 'PostalAddress', addressLocality: 'Gweru', addressCountry: 'ZW' },
  sameAs: [
    'https://www.linkedin.com/in/consolemangena404/',
    'https://www.facebook.com/einevalabs/',
    'https://github.com/einevalabs',
  ],
};

export default function Home() {
  const news = useForm({ email: '', botcheck: '' });
  const subscribe = (e) => {
    e.preventDefault();
    news.post('/newsletter/subscribe', { preserveScroll: true });
  };

  return (
    <App>
      <Head
        title="EINEVA Labs | Software Engineering, Immersive CGI & Cybersecurity - Zimbabwe"
        description="Software engineering, immersive CGI & film (3D/2D animation, CGI/VFX, VR/AR), and cybersecurity research. EINEVA Labs is an African technology research lab building, securing and explaining complex systems."
      >
        <link rel="canonical" href="https://eineva.co.zw/" />
        <meta property="og:url" content="https://eineva.co.zw/" />
        <meta property="og:title" content="EINEVA Labs | Software Engineering, Immersive CGI & Cybersecurity - Zimbabwe" />
        <meta
          property="og:description"
          content="An African technology research lab. Software engineering, immersive CGI & film, and cybersecurity — under one roof, because the hard problems need all three."
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }} />
      </Head>

      {/* Hero */}
      <section className="m-hero m-full" style={{ marginTop: 'calc(-1 * 2.5rem)' }}>
        {/* The live WebGL field. It draws its own canvas on desktop only and
            takes over from the flat glyphs below; on a small screen, under
            reduced motion or without WebGL it never starts and the glyphs
            stay exactly as they were. Decorative, so it is aria-hidden. */}
        <HeroField />

        {/* The three disciplines drawn as line glyphs at the hero edges, in
            place of the abstract squares mistral.ai uses. Decorative only. */}
        <span className="m-hero-glyph" style={{ left: '-3.5rem', bottom: '2%' }}>
          <RenderIcon size={220} strokeWidth={0.6} />
        </span>
        <span className="m-hero-glyph m-hero-glyph--red" style={{ left: '5%', top: '6%' }}>
          <ScopeIcon size={104} strokeWidth={0.9} />
        </span>
        <span className="m-hero-glyph m-hero-glyph--warm" style={{ right: '3.5%', top: '8%' }}>
          <ShieldIcon size={136} strokeWidth={0.8} />
        </span>
        <span className="m-hero-glyph" style={{ right: '2rem', bottom: '-2.5rem' }}>
          <RadarIcon size={168} strokeWidth={0.7} />
        </span>

        <div className="m-hero-inner">
          <p className="m-eyebrow">Technology research lab · Gweru, Zimbabwe</p>

          <h1 className="m-hero-title">
            <Mark />
            We build, secure and <em>render</em> the systems Africa runs on.
          </h1>

          <p className="m-hero-sub">
            Three disciplines under one roof — software engineering, immersive CGI &amp; film, and
            cybersecurity — because the hard problems need all three, and no handover in between.
          </p>

          <div className="m-hero-meta">
            <span>Software engineering</span>
            <span>Immersive CGI &amp; film</span>
            <span>Cybersecurity</span>
          </div>
        </div>
      </section>

      {/* Logo wall */}
      <section className="m-full" style={{ borderBottom: 'var(--hairline)' }} aria-label="Technologies and platforms we work with">
        <div className="m-logogrid">
          {TECH.map(([src, alt]) => (
            <div key={alt} title={alt}>
              <img src={src} alt="" loading="lazy" width="40" height="40" />
              <span className="sr-only">{alt}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Section head */}
      <div className="m-section-head m-full">
        <div>
          <p className="m-eyebrow" style={{ marginBottom: '1rem' }}>Capabilities</p>
          <h2 className="m-h2">One lab. No handovers.</h2>
        </div>
        <Link href="/services" className="m-pill">
          All capabilities
          <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </div>

      {/* Departments */}
      <section className="m-full grid md:grid-cols-3" style={{ borderBottom: 'var(--hairline)' }}>
        {DEPTS.map((d) => (
          <article className="m-cell" key={d.label}>
            <div className="m-celltop">
              <span className="m-iconbadge">
                <d.icon size={22} />
              </span>
              <span className="m-cellnum">{d.n}</span>
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 500, letterSpacing: '-0.015em', marginBottom: '0.85rem' }}>
              {d.label}
            </h3>
            <p style={{ color: 'var(--color-text-dim)', fontSize: '0.95rem', lineHeight: 1.6 }}>{d.text}</p>
            <Link
              href={`/services#${d.id}`}
              className="inline-flex items-center gap-2 text-[0.9rem] font-medium no-underline"
              style={{ color: 'var(--color-text)', marginTop: '1.75rem' }}
            >
              See the work
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </section>

      {/* Product — two columns divided by a hairline */}
      <section className="m-split m-full" style={{ borderBottom: 'var(--hairline)' }}>
        <div>
          <p className="m-eyebrow" style={{ marginBottom: '1.5rem' }}>Innovation &amp; products</p>
          <h2 className="m-h2" style={{ marginBottom: '1.25rem' }}>SiteSurveyor. We make the tools, you keep them.</h2>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '1rem', lineHeight: 1.65, marginBottom: '1rem' }}>
            A complete framework combining Tauri&rsquo;s cross-platform performance with native Solana
            integration and AI capabilities to run complex, secure surveying workflows.
          </p>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '0.95rem', lineHeight: 1.65, marginBottom: '2rem' }}>
            Blockchain-anchored records, offline-first capture, and an audit trail that survives the field.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects/sitesurveyor"
              className="m-pill"
            >
              Explore SiteSurveyor
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <a
              href="https://sitesurveyor.tech"
              target="_blank"
              rel="noopener"
              className="m-pill m-pill--ghost"
            >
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
            minHeight: 320,
          }}
        >
          <img
            src="/assets/images/logos/sitesurveyor.jpeg"
            alt="SiteSurveyor"
            width="200"
            height="200"
            loading="lazy"
            style={{ width: 200, height: 'auto', border: 'var(--hairline)', borderRadius: 'var(--radius-md)' }}
          />
        </div>
      </section>

      {/* Approach */}
      <div className="m-section-head m-full">
        <div>
          <p className="m-eyebrow" style={{ marginBottom: '1rem' }}>Our approach</p>
          <h2 className="m-h2">Investigate, build, show.</h2>
        </div>
        <p style={{ maxWidth: '42ch', color: 'var(--color-text-dim)', fontSize: '0.95rem', lineHeight: 1.6 }}>
          Every offensive technique we use is authorised, scoped, and applied in service of a defensive
          outcome. Every system we build is designed to be explained.
        </p>
      </div>

      <section className="m-full grid sm:grid-cols-2 lg:grid-cols-4" style={{ borderBottom: 'var(--hairline)' }}>
        {STEPS.map(([n, title, text, Icon]) => (
          <div className="m-cell" key={n}>
            <div className="m-celltop">
              <span className="m-iconbadge">
                <Icon size={22} />
              </span>
              <span className="m-cellnum">{n}</span>
            </div>
            <p style={{ color: 'var(--color-heading)', fontWeight: 500, marginBottom: '0.5rem' }}>{title}</p>
            <p>{text}</p>
          </div>
        ))}
      </section>

      {/* Quote */}
      <section className="m-full" style={{ borderBottom: 'var(--hairline)' }}>
        <div className="m-quote">
          &ldquo;Security is two-sided. We break in only with written authorisation, then stay to close
          what we found — and we render the result so the people who own the system can see exactly what
          changed.&rdquo;
          <footer>EINEVA Labs · Rules of engagement</footer>
        </div>
      </section>

      {/* Newsletter */}
      <section className="m-band--sunken m-full" style={{ borderBottom: 'var(--hairline)' }}>
        <div className="m-pad mx-auto grid max-w-[1240px] items-end gap-10 lg:grid-cols-2">
          <div>
            <p className="m-eyebrow" style={{ marginBottom: '1.25rem' }}>Newsletter</p>
            <h2 className="m-h2">Stay informed.</h2>
            <p style={{ marginTop: '1rem', maxWidth: '46ch', color: 'var(--color-text-dim)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Research releases, project updates and service announcements. No spam, unsubscribe anytime.
            </p>
          </div>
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
              className="min-w-0 flex-1 border-0 border-b px-0 py-3 text-[0.95rem] outline-none"
              style={{
                background: 'transparent',
                borderBottomColor: 'var(--color-border-hover)',
                color: 'var(--color-text)',
              }}
            />
            <input type="checkbox" name="botcheck" className="hidden" readOnly tabIndex={-1} aria-hidden="true" />
            <button type="submit" className="m-cta" disabled={news.processing} style={{ background: 'var(--color-red)', color: '#fff' }}>
              {news.processing ? 'Sending' : 'Subscribe'}
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>
    </App>
  );
}
