import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import App from '@/Layouts/App';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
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
  Target, Globe, Boxes, Video, Clapperboard, Glasses, ScanFace, Monitor, Smartphone,
  Image as ImageIcon, Layers, Search, Plus, Minus,
} from 'lucide-react';

const ICONS = { Code2, Server, Box, Wrench, Settings, ShieldCheck, Zap, Cloud, Cpu, FileText, Target, Globe, Boxes, Video, Clapperboard, Glasses, ScanFace, Monitor, Smartphone, ImageIcon, Layers, Search };

const DEPTS = [
  {
    id: 'dept-software',
    dept: 'software',
    title: 'Software Engineering',
    cta: { subject: 'Software Engineering enquiry', dept: 'software' },
    intro: 'Applications, APIs and products, from the first prototype through handover and maintenance. This team built SiteSurveyor, so the way we work is visible in shipped software rather than promised in a brochure.',
    categories: [
      {
        title: 'Custom Software Development',
        open: true,
        services: [
          ['Code2', 'Application Development', 'Web, desktop and mobile applications built against a stated specification, with handover documentation and a maintenance plan attached rather than offered later.'],
          ['Server', 'API & Backend Systems', 'REST and event-driven services, data modelling, and third-party API integration. It is the layer most products actually depend on.'],
          ['Box', 'Product & Prototype Development', 'Turning an idea into something that runs. SiteSurveyor started here, as a specification rather than a feature list.'],
          ['Wrench', 'Maintenance & Support', 'Dependency upgrades, bug fixing, monitoring and iteration on systems we built or systems we inherited. Being maintainable by whoever comes next is part of the deliverable.'],
        ],
      },
      {
        title: 'Engineering Practice',
        open: false,
        services: [
          ['Settings', 'Architecture & Code Review', 'Design review and code review before the expensive stage, when a structural decision is still cheap to change.'],
          ['ShieldCheck', 'Secure by Construction', 'Every system we build is designed against the findings our security testing produces, so the defects we already know how to find are never introduced in the first place.'],
          ['Zap', 'Performance & Scale', 'Profiling and optimisation against real workloads, rather than assumptions about where the bottleneck is.'],
        ],
      },
    ],
  },
  {
    id: 'dept-3d',
    dept: 'three_d',
    title: 'Immersive CGI & Film',
    cta: { subject: 'Immersive CGI & Film enquiry', dept: 'three_d' },
    intro: 'CGI and VFX, 3D and 2D animation, films, virtual reality and augmented reality — the invisible made visible. An attack path, a system architecture or a survey dataset is easier to act on when it can be seen and walked through. We model, animate, render and build the frontend that runs it. One team, no handover between the design and the code.',
    embeds: true,
    categories: [
      {
        title: 'Immersive CGI & Film Services',
        open: true,
        services: [
          ['Boxes', '3D Modelling & Asset Creation', 'Hard-surface and organic assets, modelled, textured and optimised for web or real-time use, delivered at the resolution and topology the target actually needs.'],
          ['Video', '3D & 2D Animation & Motion Design', 'Motion graphics, 2D and 3D animated sequences that explain a system, a process or a finding to someone who does not already hold the context. Storyboarded, animated and delivered at the length and format the channel needs.'],
          ['Zap', 'CGI & VFX', 'Computer-generated imagery and visual effects: simulation, rendering, compositing and integration of CG elements into live footage for film, advertising and product visualisation.'],
          ['Clapperboard', 'Films & Video Production', 'Short films, explainers and brand films — scripted, storyboarded, shot or fully CG, edited and graded in-house, from concept to final delivery format.'],
          ['Glasses', 'Virtual Reality (VR)', 'Immersive 3D environments people step into: training simulations, virtual walkthroughs of architectures and sites, and interactive exhibits that run on standalone headsets or in the browser.'],
          ['ScanFace', 'Augmented Reality (AR)', 'CG layered onto the real world through a phone camera: product try-ons, AR data overlays on sites and equipment, and interactive print — anchored to the physical space, not floating in a void.'],
          ['Code2', 'Frontend Development', 'The interface the animation lands in. Component-based builds, design systems, scroll and transition choreography, and accessibility, all in the same codebase as the motion work, so what ships is what was designed.'],
          ['Layers', 'Interactive 3D & WebGL', 'Real-time browser scenes: explorable configurations, architecture walkthroughs and data visualisations that respond to input rather than playing a fixed video.'],
          ['Smartphone', 'Mobile & Responsive Interfaces', 'The same discipline on a small screen. Touch-driven scenes, responsive layouts and performance budgets that hold on a mid-range Android, not just the machine it was designed on.'],
          ['ImageIcon', 'Brand & Product Visualisation', 'Product renders and visual assets for marketing, investor-facing material and technical documentation.'],
        ],
      },
    ],
  },
  {
    id: 'dept-cyber',
    dept: 'cyber',
    title: 'Cybersecurity',
    cta: { subject: 'Cybersecurity enquiry', dept: 'cyber' },
    intro: 'Offensive and defensive security, delivered with authorisation and care. Security is two-sided, and we work both sides. Every technique used to prove a weakness is also the technique that closes it.',
    categories: [
      {
        title: 'Security Assessment',
        open: true,
        tag: { label: 'Offensive', side: 'offensive' },
        services: [
          ['Search', 'Penetration Testing', 'Simulating real-world attacks across web, mobile, network, and cloud environments to identify vulnerabilities before adversaries do. Every test is carried out with written authorisation, an agreed scope, and documented rules of engagement.'],
          ['Zap', 'Vulnerability Assessment', 'Systematic scanning and analysis of systems, networks, and applications to identify, prioritise, and remediate security weaknesses.'],
          ['ShieldCheck', 'Red Teaming', "Full-scope adversarial simulations that test people, processes, and technology - going beyond automated tools to emulate real threat actors. Scoped and authorised up front, and run with the client's own response team on standby."],
        ],
      },
      {
        title: 'Secure Development & Cloud',
        open: false,
        tag: { label: 'Defensive', side: 'defensive' },
        services: [
          ['Code2', 'Secure Software Development', 'Embedding security into every stage of the SDLC - from threat modelling and secure architecture reviews to code auditing and security testing.'],
          ['Zap', 'DevSecOps & Secure CI/CD', 'Integrating automated security gates, SAST/DAST tooling, and policy-as-code into development pipelines for continuous, shift-left security.'],
          ['Cloud', 'Cloud Security', 'Assessing and hardening cloud environments across AWS, Azure, and GCP - including posture management, identity security, and workload protection.'],
        ],
      },
      {
        title: 'Threat Intelligence & Response',
        open: false,
        tag: { label: 'Defensive', side: 'defensive' },
        services: [
          ['Cpu', 'AI Threat Intelligence', 'Leveraging machine learning and data-driven analysis to detect, predict, and respond to emerging threats with context-aware intelligence pipelines.'],
          ['FileText', 'Incident Response & Forensics', 'Rapid containment, eradication, and recovery from security breaches - supported by digital forensics to understand root cause and preserve evidence.'],
        ],
      },
      {
        title: 'Managed Security & Advisory',
        open: false,
        tag: { label: 'Defensive', side: 'defensive' },
        services: [
          ['ShieldCheck', 'Managed Security Services (MSS)', '24/7 monitoring, threat hunting, and security operations - providing enterprise-grade defence without the overhead of building an in-house SOC.'],
          ['Target', 'SOC Advisory', 'Helping organisations design, build, and mature their Security Operations Centres - from tool selection and workflow design to team skilling.'],
          ['FileText', 'Compliance & Risk Advisory', 'Guidance on regulatory frameworks including POPIA, ISO 27001, and industry standards - helping organisations navigate compliance and manage cyber risk.'],
          ['Search', 'Cybersecurity Consultancy', 'Strategic advisory covering security program design, technology selection, vendor evaluation, policy development, and board-level risk reporting for organisations of all sizes.'],
        ],
      },
    ],
  },
];

function ZoomableCampus() {
  const [scale, setScale] = useState(1);
  const apply = (s) => setScale(Math.min(2.5, Math.max(1, s)));
  return (
    <div className="video-embed">
      <div className="video-embed__stage">
        <iframe
          id="campus-frame"
          src="https://kroscloud.com/3d/Campus/3i2t"
          loading="lazy"
          frameBorder="0"
          sandbox="allow-top-navigation allow-scripts allow-forms allow-same-origin allow-popups allow-modals"
          allowFullScreen
          mozallowfullscreen="true"
          webkitallowfullscreen="true"
          style={{ transformOrigin: 'center center', transform: `scale(${scale})` }}
          title="Campus interactive 3D walkthrough"
        ></iframe>
        <div className="zoom-controls" role="group" aria-label="Zoom controls">
          <Button type="button" variant="outline" size="icon-sm" aria-label="Zoom out" onClick={() => apply(scale - 0.25)}><Minus size={16} /></Button>
          <span id="zoom-level">{Math.round(scale * 100)}%</span>
          <Button type="button" variant="outline" size="icon-sm" aria-label="Zoom in" onClick={() => apply(scale + 0.25)}><Plus size={16} /></Button>
        </div>
      </div>
      <div className="video-embed__bar">
        <strong>Campus — interactive 3D walkthrough</strong>
        <span>Explore the campus model in your browser · use + / − to zoom</span>
      </div>
    </div>
  );
}

function ServiceIcon({ name }) {
  const Icon = ICONS[name] || Box;
  return <Icon className="service-icon" width={20} height={20} strokeWidth={2} aria-hidden="true" />;
}

function QuoteDialog({ block }) {
  const [open, setOpen] = useState(false);
  const form = useForm({
    name: '',
    email: '',
    department: block.cta.dept,
    subject: block.cta.subject,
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

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="dept-cta">Request a quote</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Request a quote — {block.title}</DialogTitle>
          <DialogDescription>
            Tell us a little about the engagement and we will come back with a scoped response. This sends the same form as the contact page.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="grid gap-2">
            <Label htmlFor={`quote-name-${block.dept}`}>Name</Label>
            <Input id={`quote-name-${block.dept}`} type="text" name="name" placeholder="Your name" autoComplete="name" required value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} />
            {form.errors.name && <p className="text-sm" style={{ color: '#E0484D' }}>{form.errors.name}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`quote-email-${block.dept}`}>Email</Label>
            <Input id={`quote-email-${block.dept}`} type="email" name="email" placeholder="your@email.com" autoComplete="email" required value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
            {form.errors.email && <p className="text-sm" style={{ color: '#E0484D' }}>{form.errors.email}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`quote-message-${block.dept}`}>What do you need?</Label>
            <Textarea id={`quote-message-${block.dept}`} name="message" placeholder="Describe the problem or project..." required minLength={10} maxLength={5000} value={form.data.message} onChange={(e) => form.setData('message', e.target.value)} />
            {form.errors.message && <p className="text-sm" style={{ color: '#E0484D' }}>{form.errors.message}</p>}
          </div>
          <input type="checkbox" name="botcheck" className="hidden" readOnly tabIndex={-1} aria-hidden="true" />
          <DialogFooter>
            <Button type="submit" disabled={form.processing}>{form.processing ? 'Sending...' : 'Send request'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function Services() {
  return (
    <App>
      <Head
        title="Capabilities - Software Engineering, Immersive CGI & Film, Cybersecurity - EINEVA Labs"
        description="EINEVA Labs capabilities: custom software and API development, immersive CGI & film (CGI/VFX, 3D & 2D animation, films, VR/AR) and frontend development, plus authorised penetration testing and red teaming."
      >
        <link rel="canonical" href="https://eineva.co.zw/services" />
        <meta property="og:url" content="https://eineva.co.zw/services" />
        <meta property="og:title" content="Capabilities - Software Engineering, Immersive CGI & Film, Cybersecurity - EINEVA Labs" />
        <meta property="og:description" content="Custom software and product engineering, immersive CGI & film — CGI/VFX, 3D & 2D animation, films, VR/AR — plus authorised offensive and defensive security. All from one lab, with no handovers between specialists." />
        <meta property="og:image" content="https://eineva.co.zw/assets/images/og/og-services.png" />
      </Head>

      <div className="logo">
        <img src="/assets/logo/einevalabs.png" alt="EINEVA Labs" width="150" height="150" loading="eager" style={{ maxWidth: '100%', height: 'auto', display: 'inline-block' }} />
      </div>
      <h1 className="page-title">Capabilities</h1>
      <p className="page-sub">Software engineering, immersive CGI &amp; film — CGI/VFX, 3D &amp; 2D animation, films, VR/AR — and cybersecurity, delivered with authorisation and care</p>

      <nav className="dept-nav" aria-label="Capabilities">
        <Button asChild variant="secondary" size="sm"><a href="#dept-software">Software Engineering</a></Button>
        <Button asChild variant="secondary" size="sm"><a href="#dept-3d">Immersive CGI &amp; Film</a></Button>
        <Button asChild variant="secondary" size="sm"><a href="#dept-cyber">Cybersecurity</a></Button>
      </nav>

      <div className="mv-section" style={{ marginBottom: 'var(--section-gap)' }}>
        <div className="row g-4">
          {[
            ['Offensive Security', 'We attack your systems the way a real adversary would, within strict ethical boundaries, to prove where the weaknesses are before an attacker finds them. Every assessment is carried out with written authorisation, an agreed scope, and documented rules of engagement.'],
            ['Defensive Security', 'We then help you close those gaps for good. Monitoring, detection engineering, hardening, incident response, and secure development turn a one-off test into a standing defence that keeps improving as your environment changes.'],
          ].map(([label, text]) => (
            <div className="col-md-6" key={label}>
              <Card className="mv-card h-100">
                <div className="mv-icon" aria-hidden="true"><ShieldCheck width={28} height={28} strokeWidth={1.5} /></div>
                <p className="mv-label">{label}</p>
                <p>{text}</p>
              </Card>
            </div>
          ))}
        </div>
        <p style={{ color: 'var(--color-text-dim)', fontSize: '0.95rem', margin: '1.5rem 0 0', textAlign: 'center' }}>
          All offensive work is authorised, scoped, and defensive in purpose. See our{' '}
          <Link href="/ethics">ethics &amp; responsible security policy</Link> for the commitments behind every engagement.
        </p>
      </div>

      <h2 className="section-title">What We Do</h2>
      <p style={{ color: 'var(--color-text-dim)', maxWidth: 760, margin: '0 auto 2.5rem', textAlign: 'center', fontSize: '1.05rem' }}>
        Pick the capability that matches your problem. Most of our engagements touch more than one.
      </p>

      {DEPTS.map((block) => (
        <div className="dept-block" data-dept={block.dept} id={block.id} key={block.id}>
          <div style={{ background: 'var(--color-bg-sunken)', border: '1px solid var(--color-border)', borderRadius: 12, padding: '2.5rem 2rem', marginBottom: '2.5rem' }}>
            <div className="dept-heading" style={{ marginBottom: '1rem' }}>
              <h2 style={{ margin: 0 }}>{block.title}</h2>
              <QuoteDialog block={block} />
            </div>
            <p style={{ color: 'var(--color-text-dim)', marginBottom: 0, fontSize: '1.05rem' }}>{block.intro}</p>
          </div>

          {block.embeds && (
            <>
              <div className="video-embed">
                <div style={{ position: 'relative', width: '100%', height: 0, paddingBottom: '56.250%' }}>
                  <iframe
                    allow="fullscreen" allowFullScreen height="100%" src="https://streamable.com/e/zxbzhi?" width="100%" loading="lazy"
                    style={{ border: 'none', width: '100%', height: '100%', position: 'absolute', left: 0, top: 0, overflow: 'hidden' }}
                    title="EINEVA Labs showreel"
                  ></iframe>
                </div>
                <div className="video-embed__bar">
                  <strong>Showreel — Immersive CGI &amp; Film</strong>
                  <span>Animation, CGI, VR/AR and films by EINEVA Labs</span>
                </div>
              </div>

              <ZoomableCampus />
            </>
          )}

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

      <p style={{ color: 'var(--color-text-dim)', fontSize: '0.95rem', margin: '3rem 0 0', textAlign: 'center' }}>
        Not sure which capability fits? <Link href="/contact">Tell us the problem</Link> and we will tell you which parts of the lab it needs.
      </p>
    </App>
  );
}
