import { Head, useForm, usePage } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CONTACT_TOPICS, SITE } from '@/data/businessPlan';

const CONTACT_INFO = [
  {
    label: 'Email',
    value: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
    ),
  },
  {
    label: 'Phone / WhatsApp',
    value: <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
    ),
  },
  {
    label: 'Location',
    value: 'Zimbabwe',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
    ),
  },
];

export default function Contact() {
  const page = usePage();
  const { departments } = page.props;
  const params = new URLSearchParams(page.url.split('?')[1] || '');

  const form = useForm({
    name: '',
    email: '',
    department: params.get('dept') || '',
    subject: params.get('subject') || '',
    message: '',
    botcheck: '',
  });

  const news = useForm({ email: '', botcheck: '' });

  const pickTopic = (topic) => {
    form.setData((prev) => ({
      ...prev,
      department: topic.department,
      subject: topic.subject,
    }));
  };

  const submit = (e) => {
    e.preventDefault();
    form.post('/contact', {
      preserveScroll: true,
      onSuccess: () => form.reset(),
    });
  };
  const subscribe = (e) => {
    e.preventDefault();
    news.post('/newsletter/subscribe', {
      preserveScroll: true,
      onSuccess: () => news.reset(),
    });
  };

  return (
    <App
      hero={
        <PageBanner
          eyebrow="Get In Touch"
          title="Contact Us"
          subtitle="Tell us what you are trying to solve and we will get back to you promptly."
        />
      }
    >
      <Head
        title="Contact EINEVA Labs | Software, GIS & Security, Zimbabwe"
        description="Contact EINEVA Labs in Zimbabwe for software engineering, cybersecurity, GIS configuration, remote sensing, and tracking systems."
      >
        <link rel="canonical" href="https://eineva.co.zw/contact" />
        <meta property="og:url" content="https://eineva.co.zw/contact" />
        <meta property="og:title" content="Contact - EINEVA Labs" />
        <meta property="og:description" content="Reach EINEVA Labs in Zimbabwe to discuss your project or request a quote." />
      </Head>

      {/* Info Cards */}
      <div className="info-cards" style={{ marginBottom: '2.5rem' }}>
        <div className="grid gap-4 md:grid-cols-3">
          {CONTACT_INFO.map((info) => (
            <Card className="info-card" key={info.label}>
              <div className="info-card-icon" aria-hidden="true">{info.icon}</div>
              <p className="label">{info.label}</p>
              <p className="value">{info.value}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Main Form + Sidebar */}
      <div className="contact-main">
        <div className="row g-4">
          <div className="col-lg-7">
            <div className="flex flex-wrap gap-2" style={{ marginBottom: '1rem' }} role="group" aria-label="Common solutions">
              {CONTACT_TOPICS.map((topic) => {
                const selected = form.data.subject === topic.subject && form.data.department === topic.department;
                return (
                  <button
                    key={topic.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => pickTopic(topic)}
                    className="el-quickpick"
                    style={{ width: 'auto', padding: '0.45rem 0.85rem', borderRadius: 'var(--radius-sm)' }}
                  >
                    <span className="el-quickpick-label" style={{ fontSize: '0.8rem' }}>{topic.label}</span>
                  </button>
                );
              })}
            </div>

            <form className="contact-form" onSubmit={submit} aria-label="Send a message to EINEVA Labs">
              <p className="form-title">Send a message</p>

              <div className="row g-3">
                <div className="col-sm-6">
                  <div className="field">
                    <Label htmlFor="contact-name">Name</Label>
                    <Input type="text" id="contact-name" name="name" placeholder="Your name" autoComplete="name" required value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} aria-invalid={form.errors.name ? true : undefined} aria-describedby={form.errors.name ? 'contact-name-error' : undefined} />
                    {form.errors.name && <p id="contact-name-error" role="alert" className="text-sm" style={{ color: 'var(--color-red-bright)' }}>{form.errors.name}</p>}
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="field">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input type="email" id="contact-email" name="email" placeholder="your@email.com" autoComplete="email" required value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} aria-invalid={form.errors.email ? true : undefined} aria-describedby={form.errors.email ? 'contact-email-error' : undefined} />
                    {form.errors.email && <p id="contact-email-error" role="alert" className="text-sm" style={{ color: 'var(--color-red-bright)' }}>{form.errors.email}</p>}
                  </div>
                </div>
              </div>
              <div className="field">
                <Label htmlFor="contact-department">Service <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>(optional)</span></Label>
                <Select
                  name="department"
                  value={form.data.department || '__none__'}
                  onValueChange={(v) => form.setData('department', v === '__none__' ? '' : v)}
                >
                  <SelectTrigger id="contact-department" aria-label="Service" aria-invalid={form.errors.department ? true : undefined} aria-describedby={form.errors.department ? 'contact-department-error' : undefined}>
                    <SelectValue placeholder="Not sure yet" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__none__">Not sure yet</SelectItem>
                    {Object.values(departments || {}).map((d) => (
                      <SelectItem key={d.slug} value={d.slug}>{d.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.errors.department && <p id="contact-department-error" role="alert" className="text-sm" style={{ color: 'var(--color-red-bright)' }}>{form.errors.department}</p>}
              </div>
              <div className="field">
                <Label htmlFor="contact-subject">Subject</Label>
                <Input type="text" id="contact-subject" name="subject" placeholder="What's it about?" maxLength={255} value={form.data.subject} onChange={(e) => form.setData('subject', e.target.value)} aria-invalid={form.errors.subject ? true : undefined} aria-describedby={form.errors.subject ? 'contact-subject-error' : undefined} />
                {form.errors.subject && <p id="contact-subject-error" role="alert" className="text-sm" style={{ color: 'var(--color-red-bright)' }}>{form.errors.subject}</p>}
              </div>
              <div className="field">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea id="contact-message" name="message" placeholder="Tell us about your project..." required minLength={10} maxLength={5000} value={form.data.message} onChange={(e) => form.setData('message', e.target.value)} aria-invalid={form.errors.message ? true : undefined} aria-describedby={form.errors.message ? 'contact-message-error' : undefined} />
                {form.errors.message && <p id="contact-message-error" role="alert" className="text-sm" style={{ color: 'var(--color-red-bright)' }}>{form.errors.message}</p>}
              </div>
              <input type="checkbox" name="botcheck" className="hp-field" readOnly tabIndex={-1} aria-hidden="true" />
              <Button type="submit" disabled={form.processing}>{form.processing ? 'Sending…' : 'Send message'}</Button>
            </form>
          </div>
          <div className="col-lg-5">
            <div className="notice-card" style={{ borderTop: '3px solid var(--color-red)' }}>
              <p className="notice-label">Ready to engage</p>
              <p style={{ marginBottom: 0 }}>
                Serving organizations worldwide. Pick a service if you already know what you need, or simply describe the problem and we will route it to the right lead.
              </p>
            </div>

            <div className="hours-card" style={{ marginTop: '1.25rem' }}>
              <p className="hours-label">Response Hours</p>
              {[['Monday to Friday', '08:00 to 17:00'], ['Saturday', '09:00 to 13:00'], ['Emergency', '24/7']].map(([d, t]) => (
                <div className="hours-row" key={d}>
                  <span className="hours-day">{d}</span>
                  <span className="hours-time">{t}</span>
                </div>
              ))}
            </div>

            <div className="notice-card" style={{ marginTop: '1.25rem' }}>
              <p className="notice-label">Newsletter</p>
              <p style={{ marginBottom: '0.85rem', fontSize: '0.92rem' }}>Updates on our software, security, and geospatial work.</p>
              <form onSubmit={subscribe} aria-label="Subscribe to newsletter">
                <div className="field" style={{ marginBottom: '0.75rem' }}>
                  <Input type="email" id="contact-news-email" name="email" aria-label="Email address" placeholder="your@email.com" required value={news.data.email} onChange={(e) => news.setData('email', e.target.value)} aria-invalid={news.errors.email ? true : undefined} aria-describedby={news.errors.email ? 'contact-news-email-error' : undefined} />
                  {news.errors.email && <p id="contact-news-email-error" role="alert" className="text-sm" style={{ color: 'var(--color-red-bright)' }}>{news.errors.email}</p>}
                </div>
                <input type="checkbox" name="botcheck" className="hp-field" readOnly tabIndex={-1} aria-hidden="true" />
                <Button type="submit" style={{ width: '100%' }} disabled={news.processing}>{news.processing ? 'Subscribing…' : 'Subscribe'}</Button>
                {news.wasSuccessful && (
                  <p role="status" className="text-sm" style={{ marginTop: '0.75rem', marginBottom: 0, color: 'var(--color-text-dim)' }}>
                    Subscribed — you are on the list.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </App>
  );
}
