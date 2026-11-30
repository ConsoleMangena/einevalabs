import { Head, useForm, usePage } from '@inertiajs/react';
import App from '@/Layouts/App';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function Contact() {
  const { departments } = usePage().props;
  const params = new URLSearchParams((usePage().url.split('?')[1] || ''));

  const form = useForm({
    name: '',
    email: '',
    department: params.get('dept') || '',
    subject: params.get('subject') || '',
    message: '',
    botcheck: '',
  });

  const news = useForm({ email: '', botcheck: '' });

  const submit = (e) => {
    e.preventDefault();
    form.post('/contact', { preserveScroll: true });
  };
  const subscribe = (e) => {
    e.preventDefault();
    news.post('/newsletter/subscribe', { preserveScroll: true });
  };

  return (
    <App>
      <Head
        title="Contact - EINEVA Labs"
        description="Contact EINEVA Labs in Gweru, Zimbabwe for penetration testing and threat intelligence, custom software and API development, or immersive CGI & film — CGI/VFX, 3D/2D animation, films, VR/AR."
      >
        <link rel="canonical" href="https://eineva.co.zw/contact" />
        <meta property="og:url" content="https://eineva.co.zw/contact" />
        <meta property="og:title" content="Contact - EINEVA Labs" />
        <meta property="og:description" content="Reach EINEVA Labs in Gweru, Zimbabwe for software engineering, immersive CGI & film and frontend work, or cybersecurity. Tell us what you need or describe the problem." />
      </Head>

      <div className="contact-hero">
        <div className="hero-badge">Get In Touch</div>
        <h1 className="page-title">Contact Us</h1>
        <p className="page-sub">Tell us what you are trying to solve. We will tell you which part of the lab it needs.</p>
      </div>

      {/* Info Cards row */}
      <div className="info-cards">
        <div className="row g-3">
          <div className="col-md-4">
            <div className="info-card">
              <div className="info-card-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></div>
              <p className="label">Email</p>
              <p className="value"><a href="mailto:info@eineva.co.zw">info@eineva.co.zw</a></p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="info-card">
              <div className="info-card-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div>
              <p className="label">Phone</p>
              <p className="value"><a href="tel:+263789575175">+263 78 957 5175</a></p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="info-card">
              <div className="info-card-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></div>
              <p className="label">Location</p>
              <p className="value">Gweru, Zimbabwe</p>
            </div>
          </div>
        </div>
      </div>

      {/* Two-column: Form + Sidebar */}
      <div className="contact-main">
        <div className="row g-4">
          <div className="col-lg-7">
            <form className="contact-form" onSubmit={submit} aria-label="Send a message to EINEVA Labs">
              <p className="form-title">Send a message</p>
              <div className="row g-3">
                <div className="col-sm-6">
                  <div className="field">
                    <Label htmlFor="contact-name">Name</Label>
                    <Input type="text" id="contact-name" name="name" placeholder="Your name" autoComplete="name" required value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} />
                    {form.errors.name && <p className="text-sm" style={{ color: '#E0484D' }}>{form.errors.name}</p>}
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="field">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input type="email" id="contact-email" name="email" placeholder="your@email.com" autoComplete="email" required value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
                    {form.errors.email && <p className="text-sm" style={{ color: '#E0484D' }}>{form.errors.email}</p>}
                  </div>
                </div>
              </div>
              <div className="field">
                <Label htmlFor="contact-department">What do you need? <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>(optional)</span></Label>
                <Select
                  name="department"
                  value={form.data.department || '__none__'}
                  onValueChange={(v) => form.setData('department', v === '__none__' ? '' : v)}
                >
                  <SelectTrigger id="contact-department" aria-label="What do you need?">
                    <SelectValue placeholder="Not sure / not specified" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__none__">Not sure / not specified</SelectItem>
                    {Object.values(departments || {}).map((d) => (
                      <SelectItem key={d.slug} value={d.slug}>{d.label}: {d.blurb}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="field">
                <Label htmlFor="contact-subject">Subject</Label>
                <Input type="text" id="contact-subject" name="subject" placeholder="What's it about?" value={form.data.subject} onChange={(e) => form.setData('subject', e.target.value)} />
              </div>
              <div className="field">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea id="contact-message" name="message" placeholder="Tell us more..." required minLength={10} maxLength={5000} value={form.data.message} onChange={(e) => form.setData('message', e.target.value)} />
                {form.errors.message && <p className="text-sm" style={{ color: '#E0484D' }}>{form.errors.message}</p>}
              </div>
              <input type="checkbox" name="botcheck" className="hidden" readOnly tabIndex={-1} aria-hidden="true" />
              <Button type="submit" disabled={form.processing}>{form.processing ? 'Sending...' : 'Send message'}</Button>
            </form>
          </div>
          <div className="col-lg-5">
            <div className="notice-card">
              <p className="notice-label">Ready to engage</p>
              <p>EINEVA Labs is fully operational and ready to engage. Pick what you need if you already know, otherwise just describe the problem and we will route it.</p>
            </div>

            <div className="hours-card">
              <p className="hours-label">Response Hours</p>
              {[['Monday to Friday', '08:00 to 17:00'], ['Saturday', '09:00 to 13:00'], ['Emergency', '24/7']].map(([d, t]) => (
                <div className="hours-row" key={d}>
                  <span className="hours-day">{d}</span>
                  <span className="hours-time">{t}</span>
                </div>
              ))}
            </div>

            <div className="notice-card" style={{ marginTop: '1.5rem' }}>
              <p className="notice-label">Subscribe to Newsletter</p>
              <p style={{ marginBottom: '1rem', fontSize: '0.95rem' }}>Get research releases, project updates and lab news delivered directly to your inbox.</p>
              <form onSubmit={subscribe} className="subscribe-form" aria-label="Subscribe to newsletter">
                <div className="field" style={{ marginBottom: '0.75rem' }}>
                  <Input type="email" name="email" placeholder="your@email.com" required value={news.data.email} onChange={(e) => news.setData('email', e.target.value)} />
                </div>
                <input type="checkbox" name="botcheck" className="hidden" readOnly tabIndex={-1} aria-hidden="true" />
                <Button type="submit" style={{ width: '100%', padding: '0.75rem', borderRadius: 8 }} disabled={news.processing}>Subscribe</Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </App>
  );
}
