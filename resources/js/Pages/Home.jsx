import { useEffect, useRef, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import App from '@/Layouts/App';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

function CountUp({ end, suffix = '', duration = 1400 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration);
        setVal(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [end, duration]);
  return <span ref={ref}>{val}{suffix}</span>;
}

const TECH = [
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg', 'Rust', 'tech-logo--mono'],
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original-wordmark.svg', 'Go'],
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', 'Python'],
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg', 'PHP'],
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg', 'Laravel'],
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg', 'TypeScript'],
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg', 'Three.js', 'tech-logo--mono'],
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blender/blender-original.svg', 'Blender'],
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tauri/tauri-original.svg', 'Tauri'],
  ['https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@latest/icons/solana.svg', 'Solana', 'tech-logo--mono'],
  ['https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@latest/icons/solidity.svg', 'Solidity', 'tech-logo--mono'],
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wasm/wasm-original.svg', 'WebAssembly'],
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg', 'Docker'],
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-plain.svg', 'Kubernetes'],
  ['https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg', 'AWS'],
  ['https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@latest/icons/kalilinux.svg', 'Kali Linux', 'tech-logo--mono'],
];

const DEPTS = [
  {
    dept: 'software',
    icon: 'M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25Z',
    label: 'Software Engineering',
    text: 'Custom applications, APIs and products, from the first prototype through to handover and maintenance. SiteSurveyor is this team, shipping.',
  },
  {
    dept: 'three_d',
    icon: 'M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9',
    label: 'Immersive CGI & Film',
    text: 'CGI and VFX, 3D and 2D animation, films, virtual and augmented reality, and the frontend that carries it all. Attack paths, architectures and datasets rendered so people can actually see them.',
  },
  {
    dept: 'cyber',
    icon: 'M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z',
    label: 'Cybersecurity',
    text: 'Authorised penetration testing and red teaming on one side; continuous monitoring, detection engineering, hardening and incident response on the other. Security is two-sided, and we work both sides.',
  },
];

const STEPS = [
  ['cyber', '1', 'Assess & Identify'],
  ['software', '2', 'Build & Protect'],
  ['three_d', '3', 'Monitor & Detect'],
  ['cyber', '4', 'Respond & Explain'],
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

      {/* Bento hero: headline card + showreel card */}
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-4" style={{ marginBottom: 'var(--section-gap)' }}>
        <Card className="lg:col-span-4 p-6 sm:p-9 flex flex-col justify-center" style={{ background: 'var(--color-bg-sunken)', borderColor: 'var(--color-border)' }}>
          <h1 className="glitch-text">Software engineering, immersive CGI &amp; film, and cybersecurity.</h1>
          <p className="hero-sub">
            <strong>Technology Research Lab</strong>. We investigate complex systems, build what should exist, and make it all visible. Three disciplines under one roof, because the hard problems need all three.
          </p>
          <p className="hero-sub" style={{ fontSize: '0.95rem', marginTop: '1rem' }}>
            Every engagement is carried out ethically, with written authorisation and an agreed scope.
          </p>
          <div className="hero-actions" style={{ marginTop: '2rem', marginBottom: 0 }}>
            <Button asChild>
              <Link href="/services" prefetch>Explore capabilities &rarr;</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/contact" prefetch>Get in touch</Link>
            </Button>
          </div>
        </Card>
        <Card className="lg:col-span-3 overflow-hidden flex flex-col" style={{ borderColor: 'var(--color-border)' }}>
          <div className="relative w-full aspect-video bg-black">
            <iframe
              allow="fullscreen" allowFullScreen src="https://streamable.com/e/zxbzhi?" title="EINEVA Labs showreel"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
            ></iframe>
          </div>
          <div className="flex items-center gap-2 p-4" style={{ color: 'var(--color-text-dim)', fontSize: '0.85rem' }}>
            <Play size={16} style={{ color: 'var(--color-red)' }} aria-hidden="true" />
            <strong style={{ color: 'var(--color-text)' }}>Showreel</strong> — Immersive CGI &amp; Film by EINEVA Labs
          </div>
        </Card>
      </div>

      {/* Count-up stats strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" style={{ marginBottom: 'var(--section-gap)' }}>
        {[
          { n: 2, suffix: '', label: 'Products Shipped', dept: 'software' },
          { n: 100, suffix: '%', label: 'Authorised Work', dept: 'three_d' },
          { n: 3, suffix: '', label: 'Practices', dept: 'cyber' },
          { n: null, text: 'ZW', label: 'Based In', dept: null },
        ].map((s) => (
          <Card key={s.label} className={`p-5 text-center dept-block${s.dept ? '' : ''}`} data-dept={s.dept || undefined} style={{ borderColor: 'var(--color-border)' }}>
            <div className="stat-number" style={{ fontSize: '2.2rem' }}>{s.n === null ? s.text : <CountUp end={s.n} suffix={s.suffix} />}</div>
            <div className="stat-label">{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Capabilities */}
      <div className="capabilities-section" style={{ marginBottom: 'var(--section-gap)' }}>
        <h2 className="section-title">One Lab. No Handovers.</h2>
        <p style={{ color: 'var(--color-text-dim)', maxWidth: 760, margin: '0 auto 2.5rem', textAlign: 'center', fontSize: '1.05rem' }}>
          Investigate it, build it, then show it. Most of this work needs more than one discipline, which is the entire reason they sit together instead of in three companies.
        </p>
        <div className="row g-4">
          {DEPTS.map((d) => (
            <div className="col-lg-4" key={d.dept}>
              <div className="mv-card h-100 dept-block" data-dept={d.dept} style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}>
                <div className="mv-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={d.icon} />
                  </svg>
                </div>
                <p className="mv-label">{d.label}</p>
                <p>{d.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link href="/services" className="btn btn-secondary">View all services</Link>
        </div>
      </div>

      {/* Technologies Slider */}
      <div className="tech-slider-container">
        <h2 className="tech-slider-title">Technologies &amp; Platforms We Work With</h2>
        <div className="tech-slider">
          <div className="tech-slider-track">
            {[...TECH, ...TECH].map(([src, alt, cls], i) => (
              <img key={i} src={src} alt={i < TECH.length ? alt : ''} title={alt} className={cls || ''} width="128" height="128" aria-hidden={i >= TECH.length || undefined} loading="lazy" draggable="false" />
            ))}
          </div>
        </div>
      </div>

      {/* Featured Projects */}
      <div className="projects-preview-section" style={{ marginBottom: 'var(--section-gap)' }}>
        <h2 className="section-title">Innovation &amp; Products</h2>
        <div className="projects-grid">
          <div className="row g-4">
            <div className="col-lg-12">
              <div className="project-card h-100">
                <div className="project-header">
                  <img src="/assets/images/logos/sitesurveyor.jpeg" alt="SiteSurveyor logo" className="project-logo" width="80" height="80" loading="lazy" />
                  <div>
                    <h3 className="project-title">SiteSurveyor</h3>
                    <p className="project-tagline">Blockchain &amp; AI for Surveying</p>
                  </div>
                  <span className="dept-tag" data-dept="software">Software</span>
                </div>
                <p className="project-desc">A complete framework combining Tauri's cross-platform performance with native Solana integration and AI capabilities to run complex, secure surveying workflows.</p>
                <Link href="/projects/sitesurveyor" className="project-link">Explore SiteSurveyor &rarr;</Link>
                <a href="https://sitesurveyor.tech" className="project-link" target="_blank" rel="noopener">Visit sitesurveyor.tech &#8599;</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Approach / Methodology */}
      <div className="approach-section" style={{ marginBottom: 'var(--section-gap)' }}>
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <h2 className="section-title" style={{ marginLeft: 0 }}>Our Approach</h2>
            <h3 className="page-title" style={{ textAlign: 'left', fontSize: 'clamp(1.8rem, 3vw, 2.2rem)', marginBottom: '1.5rem' }}>Investigate, Build, Show</h3>
            <p style={{ color: 'var(--color-text-dim)', marginBottom: '1.5rem', fontSize: '1.05rem' }}>
              We adjust our assessments and recommendations based on the specific infrastructure and regulatory requirements of each client.
            </p>
            <p style={{ color: 'var(--color-text-dim)', marginBottom: '1.5rem', fontSize: '1.05rem' }}>
              We identify existing weaknesses and work directly with engineering teams to implement permanent fixes, then build the tooling that keeps them fixed.
            </p>
            <p style={{ color: 'var(--color-text-dim)', marginBottom: '2rem', fontSize: '1.05rem' }}>
              Every offensive technique we use is authorised, scoped, and applied in service of a defensive outcome. Every system we build is designed to be explained, so the same insight that proves the weakness also tells you how to close it.
            </p>
            <Link href="/about" className="btn btn-primary">Learn about our mission</Link>
          </div>
          <div className="col-lg-6">
            <div className="row g-3">
              {STEPS.map(([dept, n, label]) => (
                <div className="col-sm-6" key={n}>
                  <div className="stat-card dept-block" data-dept={dept} style={{ padding: '1.8rem 1.5rem', height: '100%' }}>
                    <div className="stat-number" style={{ fontSize: '2.2rem' }}>{n}</div>
                    <div className="stat-label">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="notify notify-band">
        <div className="row align-items-center g-4">
          <div className="col-lg-5">
            <p className="notify-title">Stay informed</p>
            <p className="notify-sub">Subscribe to receive research releases, project updates and service announcements.</p>
            <p className="notify-note">No spam. Unsubscribe anytime.</p>
          </div>
          <div className="col-lg-7">
            <form className="notify-form" onSubmit={subscribe} aria-label="Subscribe to newsletter">
              <label className="sr-only" htmlFor="notify-email">Email address</label>
              <input id="notify-email" type="email" name="email" placeholder="your@email.com" autoComplete="email" required value={news.data.email} onChange={(e) => news.setData('email', e.target.value)} />
              <input type="checkbox" name="botcheck" className="hidden" readOnly tabIndex={-1} aria-hidden="true" />
              <button type="submit" disabled={news.processing}>Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </App>
  );
}
