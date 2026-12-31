import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Code2, Server, Box, Wrench, Settings, ShieldCheck, Zap, Cloud, Cpu, FileText,
  Target, Smartphone, Layers, Search, MapPin, Globe, Navigation, Database, Lock, Activity, ArrowUpRight,
} from 'lucide-react';
import { PACKAGES, PROCESS_STEPS, SITE } from '@/data/businessPlan';

const ICONS = {
  Code2, Server, Box, Wrench, Settings, ShieldCheck, Zap, Cloud, Cpu, FileText,
  Target, Smartphone, Layers, Search, MapPin, Globe, Navigation, Database, Lock, Activity,
};

const DEPTS = [
  {
    id: 'dept-software',
    dept: 'software',
    title: 'Software Engineering',
    cta: { subject: 'Software Engineering enquiry', dept: 'software' },
    intro: 'Custom web & mobile apps, APIs, ERP integrations, cloud deployment, and legacy modernization built security-first.',
    categories: [
      {
        title: 'Custom Software & Platforms',
        open: true,
        services: [
          ['Code2', 'Web & Mobile Applications', 'Full-stack TypeScript/React, Next.js, Laravel, and offline-first mobile apps tailored to your workflow.'],
          ['Server', 'API & ERP Integrations', 'REST and GraphQL APIs connecting accounting, dispatch, and field telemetry into unified systems.'],
          ['Cloud', 'Cloud & Modernization', 'Replacing fragile spreadsheets and legacy tools with reliable cloud infrastructure and automated backups.'],
          ['Wrench', 'Maintenance & Support', 'Ongoing updates, security patching, monitoring, and technical support under clear SLAs.'],
        ],
      },
      {
        title: 'Engineering Practice',
        open: false,
        services: [
          ['Settings', 'Architecture & Code Review', 'Design review and code review before structural decisions become expensive to change.'],
          ['ShieldCheck', 'Security by Design', 'Built with role-based access control, MFA, tenant isolation, and pre-launch security checks.'],
          ['Zap', 'Performance & Reliability', 'Optimized for real-world workloads and varying connectivity conditions.'],
        ],
      },
    ],
  },
  {
    id: 'dept-cyber',
    dept: 'cyber',
    title: 'Cybersecurity',
    cta: { subject: 'Cybersecurity enquiry', dept: 'cyber' },
    intro: 'Authorised penetration testing, vulnerability assessments, server hardening, Zero Trust IAM, and incident response.',
    categories: [
      {
        title: 'Security Assessment',
        open: true,
        tag: { label: 'Offensive', side: 'offensive' },
        services: [
          ['Search', 'Penetration Testing', 'Web, API, mobile, and network testing carried out strictly with written authorisation and agreed scope.'],
          ['Zap', 'Vulnerability Assessment', 'Identifying, prioritising, and remediating security weaknesses across applications and infrastructure.'],
          ['ShieldCheck', 'Red Teaming', 'Scoped adversarial exercises testing detection and response alongside your team.'],
        ],
      },
      {
        title: 'Hardening & Defense',
        open: false,
        tag: { label: 'Defensive', side: 'defensive' },
        services: [
          ['Lock', 'IAM & Server Hardening', 'Cloud and Linux hardening enforcing MFA, RBAC, and TLS/mTLS encryption.'],
          ['FileText', 'Encryption & Backup Hardening', 'Securing databases, secrets, and automated off-site backups with routine restoration testing.'],
          ['Activity', 'Monitoring & Incident Response', 'Centralized logging, alerting, containment, and root-cause analysis when incidents happen.'],
        ],
      },
    ],
  },
  {
    id: 'dept-gis',
    dept: 'gis',
    title: 'GIS Configuration',
    cta: { subject: 'GIS Configuration enquiry', dept: 'gis' },
    intro: 'PostgreSQL/PostGIS spatial databases, GeoServer & QGIS Server setup, interactive web mapping portals, and offline field data capture.',
    categories: [
      {
        title: 'Spatial Databases & Web GIS',
        open: true,
        services: [
          ['Database', 'PostgreSQL / PostGIS', 'Centralized spatial databases for farms, utilities, land parcels, and mines on open-source foundations.'],
          ['Globe', 'GeoServer, QGIS & ArcGIS Setup', 'Fast vector and raster tile servers configured for MapLibre GL, Leaflet, and OpenLayers portals.'],
          ['Smartphone', 'Offline Mobile Field Capture', 'QField, Mergin Maps, and custom offline-capable inspection apps built for remote sites.'],
          ['Layers', 'Custom Mapping Portals', 'Role-based web portals with operator training so teams can manage their own spatial assets.'],
        ],
      },
    ],
  },
  {
    id: 'dept-remote-sensing',
    dept: 'remote_sensing',
    title: 'Remote Sensing',
    cta: { subject: 'Remote Sensing enquiry', dept: 'remote_sensing' },
    intro: 'Satellite imagery analytics (Sentinel-2, Landsat), NDVI/NDWI monitoring, land-change detection, elevation modeling, and partner UAV imagery.',
    categories: [
      {
        title: 'Satellite Analytics & Earth Observation',
        open: true,
        services: [
          ['Cpu', 'NDVI / NDWI Analytics', 'Automated crop vigor, irrigation stress, and vegetation health monitoring using Sentinel-2 and Landsat imagery.'],
          ['Search', 'Land-Change Detection', 'Detecting encroachment, clearing, and boundary changes across large estates and concessions.'],
          ['Layers', 'DEM & Stockpile Modeling', 'Terrain, slope, watershed, and volumetric elevation analysis from satellite and elevation datasets.'],
          ['Target', 'Partner Aerial Imagery', 'High-resolution UAV orthomosaics subcontracted through CAAZ-certified drone operators when required.'],
        ],
      },
    ],
  },
  {
    id: 'dept-tracking',
    dept: 'tracking',
    title: 'Tracking Systems',
    cta: { subject: 'Tracking Systems enquiry', dept: 'tracking' },
    intro: 'Real-time GPS/IoT fleet, cargo, and heavy-machinery tracking with fuel monitoring, geofencing, playback, and encrypted ingestion.',
    categories: [
      {
        title: 'Fleet & Asset Telemetry',
        open: true,
        services: [
          ['Navigation', 'Real-Time GPS Tracking', 'Branded tracking portals powered by industrial GSM/GPS devices with dual-SIM roaming and offline store-and-forward memory.'],
          ['Activity', 'Fuel & CAN-Bus Telemetry', 'Fuel-level monitoring, sudden-drop siphoning alerts, engine diagnostics, and temperature sensors.'],
          ['MapPin', 'Geofencing & Driver Scoring', 'Route-deviation alerts, geofence entry/exit rules, historical playback, and driver behavior reports.'],
          ['Lock', 'Encrypted Telemetry Ingestion', 'Hardened TLS/mTLS ingestion pipelines isolating every client’s location and operational data.'],
        ],
      },
    ],
  },
];

function ServiceIcon({ name }) {
  const Icon = ICONS[name] || Box;
  return <Icon className="service-icon" width={20} height={20} strokeWidth={2} aria-hidden="true" />;
}

function QuoteDialog({ title, dept, subject, label = 'Request a quote', className = 'dept-cta' }) {
  const [open, setOpen] = useState(false);
  const form = useForm({
    name: '',
    email: '',
    department: dept,
    subject,
    message: '',
    botcheck: '',
  });

  const submit = (e) => {
    e.preventDefault();
    form.post('/contact', {
      preserveScroll: true,
      onSuccess: () => {
        setOpen(false);
        form.reset();
      },
    });
  };

  const uid = `${dept}-${subject.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24)}`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className={className}>{label}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Request a quote: {title}</DialogTitle>
          <DialogDescription>
            Tell us a little about what you need and we will get back to you with a scoped response.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="grid gap-2">
            <Label htmlFor={`quote-name-${uid}`}>Name</Label>
            <Input id={`quote-name-${uid}`} type="text" name="name" placeholder="Your name" autoComplete="name" required value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} aria-invalid={form.errors.name ? true : undefined} aria-describedby={form.errors.name ? `quote-name-error-${uid}` : undefined} />
            {form.errors.name && <p id={`quote-name-error-${uid}`} role="alert" className="text-sm" style={{ color: 'var(--color-red-bright)' }}>{form.errors.name}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`quote-email-${uid}`}>Email</Label>
            <Input id={`quote-email-${uid}`} type="email" name="email" placeholder="your@email.com" autoComplete="email" required value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} aria-invalid={form.errors.email ? true : undefined} aria-describedby={form.errors.email ? `quote-email-error-${uid}` : undefined} />
            {form.errors.email && <p id={`quote-email-error-${uid}`} role="alert" className="text-sm" style={{ color: 'var(--color-red-bright)' }}>{form.errors.email}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`quote-message-${uid}`}>What do you need?</Label>
            <Textarea id={`quote-message-${uid}`} name="message" placeholder="Describe your project, fleet size, site, or security scope..." required minLength={10} maxLength={5000} value={form.data.message} onChange={(e) => form.setData('message', e.target.value)} aria-invalid={form.errors.message ? true : undefined} aria-describedby={form.errors.message ? `quote-message-error-${uid}` : undefined} />
            {form.errors.message && <p id={`quote-message-error-${uid}`} role="alert" className="text-sm" style={{ color: 'var(--color-red-bright)' }}>{form.errors.message}</p>}
          </div>
          <input type="checkbox" name="botcheck" className="hp-field" readOnly tabIndex={-1} aria-hidden="true" />
          <DialogFooter>
            <Button type="submit" disabled={form.processing}>{form.processing ? 'Sending…' : 'Send request'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function Services() {
  const FAQS = [
    [
      'Do you work with organizations outside Zimbabwe?',
      'Yes. We are based in Zimbabwe and deliver software, cybersecurity, GIS, remote sensing, and tracking systems remotely for organizations worldwide, with on-site support available regionally when required.',
    ],
    [
      'How are projects scoped and priced?',
      'Every engagement starts with a short discovery call to confirm goals, timelines, and security requirements. You receive a written scope with fixed deliverables or a milestone plan before work begins.',
    ],
    [
      'What payment methods do you support in the Marketplace?',
      'Marketplace orders are processed securely through Pesepay, supporting EcoCash, Visa, Mastercard, and InnBucks. Order confirmation and receipts are emailed immediately once payment settles.',
    ],
    [
      'Do you provide support and maintenance after delivery?',
      'Yes. We offer ongoing maintenance, security patching, monitoring, and GIS/telemetry support agreements tailored to your operational needs.',
    ],
  ];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };

  return (
    <App
      hero={
        <PageBanner
          eyebrow="Services"
          title="What We Build & Deliver"
          subtitle="Five integrated engineering disciplines delivered on proven open-source foundations with security built in from day one."
          action={
            <Link href="/contact" className="el-btn-crimson" style={{ height: 42, padding: '0 1.25rem' }}>
              Request a quote
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          }
        />
      }
    >
      <Head
        title="Software, Cybersecurity & GIS Services in Zimbabwe | EINEVA Labs"
        description={SITE.description}
      >
        <link rel="canonical" href="https://eineva.co.zw/services" />
        <meta property="og:url" content="https://eineva.co.zw/services" />
        <meta property="og:title" content="Services - EINEVA Labs" />
        <meta property="og:description" content="Software engineering, cybersecurity, GIS configuration, remote sensing, and tracking systems." />
        <meta property="og:image" content="https://eineva.co.zw/assets/images/og/og-services.png" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </Head>

      <nav className="dept-nav" aria-label="Services navigation">
        <Button asChild variant="secondary" size="sm"><a href="#dept-software">Software</a></Button>
        <Button asChild variant="secondary" size="sm"><a href="#dept-cyber">Cybersecurity</a></Button>
        <Button asChild variant="secondary" size="sm"><a href="#dept-gis">GIS</a></Button>
        <Button asChild variant="secondary" size="sm"><a href="#dept-remote-sensing">Remote Sensing</a></Button>
        <Button asChild variant="secondary" size="sm"><a href="#dept-tracking">Tracking</a></Button>
        <Button asChild variant="outline" size="sm"><a href="#packages">Packages</a></Button>
      </nav>

      {DEPTS.map((block) => (
        <div className="dept-block" data-dept={block.dept} id={block.id} key={block.id} style={{ marginBottom: '3rem' }}>
          <div style={{ background: 'var(--color-bg-sunken)', border: 'var(--hairline)', borderRadius: 'var(--radius-md)', padding: '1.75rem 2rem', marginBottom: '1rem' }}>
            <div className="dept-heading" style={{ marginBottom: '0.65rem', flexWrap: 'wrap' }}>
              <h2 style={{ margin: 0 }}>{block.title}</h2>
              <QuoteDialog title={block.title} dept={block.cta.dept} subject={block.cta.subject} />
            </div>
            <p style={{ color: 'var(--color-text-dim)', marginBottom: 0, fontSize: '1rem', lineHeight: 1.6 }}>{block.intro}</p>
          </div>

          <Accordion
            type="multiple"
            defaultValue={block.categories.filter((c) => c.open).map((c) => c.title)}
          >
            {block.categories.map((cat) => (
              <AccordionItem value={cat.title} className="category" key={cat.title}>
                <AccordionTrigger className="category-header">
                  <span className="category-accent" aria-hidden="true"></span>
                  <span className="category-title">{cat.title}</span>
                  {cat.tag && <span className="category-tag" data-side={cat.tag.side}>{cat.tag.label}</span>}
                </AccordionTrigger>
                <AccordionContent className="category-services">
                  {cat.services.map(([icon, title, text]) => (
                    <div className="service" key={title}>
                      <h3><ServiceIcon name={icon} />{title}</h3>
                      <p>{text}</p>
                    </div>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      ))}

      {/* Clean Packages section */}
      <section id="packages" style={{ marginTop: '4rem', marginBottom: '4rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <p className="m-eyebrow" style={{ marginBottom: '0.65rem' }}>Packages</p>
          <h2 className="m-h2" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>Flagship Solutions</h2>
        </div>

        <div className="el-pkg-grid el-pkg-grid--3" style={{ borderTop: 'var(--hairline)' }}>
          {PACKAGES.map((pkg) => (
            <article className="el-pkg" key={pkg.slug}>
              <p className="el-pkg-sector" style={{ marginBottom: '0.55rem', color: 'var(--color-red-bright)' }}>
                {pkg.sector}
              </p>
              <h3 className="el-pkg-title">{pkg.name}</h3>
              <p className="el-pkg-desc">{pkg.summary}</p>
              <div className="el-pkg-foot">
                <QuoteDialog
                  title={pkg.name}
                  dept={pkg.dept}
                  subject={pkg.subject}
                  label="Request a quote"
                  className="w-full"
                />
              </div>
            </article>
          ))}
          <article className="el-pkg" style={{ background: 'var(--color-bg-sunken)' }}>
            <p className="el-pkg-sector" style={{ marginBottom: '0.55rem' }}>Custom Scope</p>
            <h3 className="el-pkg-title">Need a tailored solution?</h3>
            <p className="el-pkg-desc">Combine software, security, GIS, satellite analytics, or tracking into one system scoped to your operations.</p>
            <div className="el-pkg-foot">
              <Button asChild variant="outline" className="w-full">
                <Link href="/contact">Contact our team</Link>
              </Button>
            </div>
          </article>
        </div>
      </section>

      {/* Simple 4-step process */}
      <section style={{ marginBottom: '3.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <p className="m-eyebrow" style={{ marginBottom: '0.65rem' }}>Process</p>
          <h2 className="m-h2" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>How We Work</h2>
        </div>
        <div className="m-full grid sm:grid-cols-2 lg:grid-cols-4" style={{ borderTop: 'var(--hairline)', borderLeft: 'var(--hairline)' }}>
          {PROCESS_STEPS.map(([n, title, text]) => (
            <div className="m-cell" key={n}>
              <span className="el-sector-num" style={{ display: 'block' }}>{n}</span>
              <h3 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: '0.45rem' }}>{title}</h3>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ marginBottom: '3.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <p className="m-eyebrow" style={{ marginBottom: '0.65rem' }}>FAQ</p>
          <h2 className="m-h2" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>Common Questions</h2>
        </div>
        <Accordion type="single" collapsible>
          {FAQS.map(([question, answer], i) => (
            <AccordionItem value={`faq-${i}`} className="category" key={question}>
              <AccordionTrigger className="category-header">
                <span className="category-title">{question}</span>
              </AccordionTrigger>
              <AccordionContent className="category-services" style={{ padding: '1.15rem 1.25rem' }}>
                <p style={{ margin: 0, color: 'var(--color-text-dim)', lineHeight: 1.65 }}>{answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <div className="status-banner" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.25rem' }}>
        <div>
          <div className="status-label">Not sure where to start?</div>
          <p style={{ margin: 0 }}>Tell us the problem and we will recommend the right solution. Read our <Link href="/ethics">ethics policy</Link> for security engagement rules.</p>
        </div>
        <Link href="/contact" className="m-cta m-cta--red" style={{ height: 42, borderRadius: 'var(--radius-md)' }}>
          Get in touch
          <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </div>
    </App>
  );
}
