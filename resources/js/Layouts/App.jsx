import { useEffect, useState } from 'react';
import { Link, usePage, useForm, router } from '@inertiajs/react';
import { ShoppingCart, Menu, GitBranch } from 'lucide-react';

/* lucide dropped brand icons; keep the real brand marks as inline SVGs. */
const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={props.size || 22} height={props.size || 22} aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);
const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={props.size || 22} height={props.size || 22} aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
);
import { toast } from 'sonner';
import {
  NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink,
} from '@/components/ui/navigation-menu';
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import CommandPalette from '@/components/CommandPalette';
import ThemeToggle from '@/components/ThemeToggle';
import ProgressBar from '@/components/ProgressBar';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/team', label: 'Team' },
  { href: '/blog', label: 'Blog', prefix: '/blog' },
  { href: '/contact', label: 'Contact' },
];

export default function App({ children }) {
  const { cartCount, flash } = usePage().props;
  const pageUrl = usePage().url;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Flash messages become Sonner toasts; also fire on Inertia navigations. */
  useEffect(() => {
    if (flash?.success) toast.success(flash.success);
    if (flash?.error) toast.error(flash.error);
  }, [flash?.success, flash?.error]);

  const news = useForm({ email: '', botcheck: '' });
  const subscribe = (e) => {
    e.preventDefault();
    news.post('/newsletter/subscribe', {
      preserveScroll: true,
      onSuccess: () => { news.reset(); toast.success('Subscribed — welcome aboard.'); },
      onError: () => toast.error('Could not subscribe — check the email and try again.'),
    });
  };

  const isActive = (item) => (item.prefix ? pageUrl.startsWith(item.prefix) : pageUrl === item.href || pageUrl.startsWith(item.href + '?'));

  return (
    <>
      <ProgressBar />
      <Toaster />

      <nav className={`topbar${scrolled ? ' is-scrolled' : ''}`} aria-label="Primary">
        <div className="topbar__inner">
          <Link href="/" className="topbar__brand" aria-label="EINEVA Labs home" prefetch>
            <img src="/assets/logo/einevalabs.png" alt="" width="32" height="32" />
            <span>
              EINEVA <span className="brand-accent">LABS</span>
            </span>
          </Link>

          {/* Desktop navigation — shadcn NavigationMenu */}
          <div className="topbar__menu topbar__menu--desktop">
            <NavigationMenu>
              <NavigationMenuList>
                {NAV.map((item) => (
                  <NavigationMenuItem key={item.href}>
                    <NavigationMenuLink asChild aria-current={isActive(item) ? 'page' : undefined}>
                      <Link href={item.href} prefetch>{item.label}</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="topbar__actions" style={{ marginLeft: 'auto' }}>
            <CommandPalette />
            <ThemeToggle />
            <Link href="/store" className="btn btn-primary topbar__cta" title="EINEVA Marketplace" aria-label="EINEVA Marketplace, EINEVA Labs store" prefetch>
              <ShoppingCart size={18} strokeWidth={2.2} aria-hidden="true" />
              <span className="topbar__cta-label">Marketplace</span>
              <span className="sr-only">EINEVA Marketplace</span>
            </Link>
            {cartCount > 0 && (
              <Link href="/cart" className="topbar__cta topbar__cta--cart" aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`} prefetch>
                <span aria-hidden="true" style={{ position: 'relative', display: 'inline-flex' }}>
                  <ShoppingCart size={20} strokeWidth={2} aria-hidden="true" />
                  <span
                    className="topbar__cta-badge"
                    style={{
                      position: 'absolute', top: -8, right: -10, background: 'var(--color-red)',
                      padding: '0.15rem 0.3rem', borderRadius: 9999, fontSize: '0.65rem', fontWeight: 700,
                      color: '#fff', minWidth: '1rem', textAlign: 'center', lineHeight: 1,
                    }}
                  >
                    {cartCount}
                  </span>
                </span>
              </Link>
            )}

            {/* Mobile — shadcn Sheet */}
            <Sheet>
              <SheetTrigger asChild>
                <button className="topbar__toggle" type="button" aria-label="Open menu">
                  <Menu size={20} aria-hidden="true" />
                </button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>
                    <Link href="/" className="topbar__brand" aria-label="EINEVA Labs home">
                      <img src="/assets/logo/einevalabs.png" alt="" width="28" height="28" />
                      <span>EINEVA <span className="brand-accent">LABS</span></span>
                    </Link>
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 mt-2" aria-label="Mobile">
                  {NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch
                      aria-current={isActive(item) ? 'page' : undefined}
                      className={`block rounded-lg px-3 py-2.5 text-sm font-semibold ${isActive(item) ? 'bg-accent text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'}`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto">
                  <Button asChild className="w-full">
                    <Link href="/store" prefetch><ShoppingCart size={16} /> Marketplace</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      <div className="container">
        {children}

        <footer className="site-footer" style={{ padding: '5rem 0 2rem', marginTop: '5rem', borderTop: '1px solid var(--color-border)' }}>
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <Link href="/" className="topbar__brand" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-heading)', marginBottom: '1.5rem', textDecoration: 'none' }} prefetch>
                <img src="/assets/logo/einevalabs.png" alt="" width="36" height="36" style={{ borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-hover)' }} />
                <span>
                  EINEVA <span style={{ color: 'var(--color-red)' }}>LABS</span>
                </span>
              </Link>
              <p style={{ color: 'var(--color-text-dim)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>Technology research, engineering and visualisation for Africa</p>
              <div className="social" aria-label="Social media links" style={{ display: 'flex', gap: '1rem' }}>
                <a href="https://www.linkedin.com/in/consolemangena404/" target="_blank" rel="noopener" aria-label="LinkedIn" style={{ color: 'var(--color-icon)' }}><LinkedinIcon /></a>
                <a href="https://www.facebook.com/einevalabs/" target="_blank" rel="noopener" aria-label="Facebook" style={{ color: 'var(--color-icon)' }}><FacebookIcon /></a>
                <a href="https://github.com/einevalabs" target="_blank" rel="noopener" aria-label="GitHub" style={{ color: 'var(--color-icon)' }}><GitBranch size={22} aria-hidden="true" /></a>
              </div>
            </div>

            <div className="col-lg-2 col-md-3 col-6">
              <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: 'var(--color-heading)', marginBottom: '1.25rem' }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
                <li><Link href="/" prefetch style={{ color: 'var(--color-text-dim)', textDecoration: 'none' }}>Home</Link></li>
                <li><Link href="/services" prefetch style={{ color: 'var(--color-text-dim)', textDecoration: 'none' }}>Services</Link></li>
                <li><Link href="/blog" prefetch style={{ color: 'var(--color-text-dim)', textDecoration: 'none' }}>Blog</Link></li>
                <li><Link href="/ethics" prefetch style={{ color: 'var(--color-text-dim)', textDecoration: 'none' }}>Ethics</Link></li>
                <li><Link href="/contact" prefetch style={{ color: 'var(--color-text-dim)', textDecoration: 'none' }}>Contact Us</Link></li>
              </ul>
            </div>

            <div className="col-lg-2 col-md-3 col-6">
              <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: 'var(--color-heading)', marginBottom: '1.25rem' }}>Contact</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
                <li><a href="mailto:info@eineva.co.zw" style={{ color: 'var(--color-text-dim)', textDecoration: 'none' }}>info@eineva.co.zw</a></li>
                <li><a href="tel:+263789575175" style={{ color: 'var(--color-text-dim)', textDecoration: 'none' }}>+263 78 957 5175</a></li>
                <li style={{ color: 'var(--color-text-dim)' }}>Gweru, Zimbabwe</li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-12">
              <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: 'var(--color-heading)', marginBottom: '1.25rem' }}>Newsletter</h4>
              <p style={{ color: 'var(--color-text-dim)', fontSize: '0.95rem', marginBottom: '1.25rem' }}>Subscribe for research releases, project updates and lab news.</p>
              <form onSubmit={subscribe} aria-label="Subscribe to newsletter" style={{ display: 'flex', gap: '0.5rem', maxWidth: 400 }}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email address..."
                  required
                  value={news.data.email}
                  onChange={(e) => news.setData('email', e.target.value)}
                  style={{ flex: 1, border: '1px solid var(--color-border)', padding: '0.6rem 1rem', borderRadius: 'var(--radius-sm)', background: 'var(--color-bg-card)', color: 'inherit', fontFamily: 'inherit', fontSize: '0.95rem', outline: 'none', minWidth: 0 }}
                />
                <input type="checkbox" name="botcheck" className="hidden" readOnly tabIndex={-1} aria-hidden="true" />
                <button type="submit" className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', whiteSpace: 'nowrap' }} disabled={news.processing}>
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div style={{ marginTop: '4rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} EINEVA Labs. All rights reserved.</p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <Link href="/privacy" prefetch style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Privacy Policy</Link>
              <Link href="/ethics" prefetch style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Ethics</Link>
              <Link href="/contact" prefetch style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Support</Link>
            </div>
          </div>
        </footer>
      </div>

      <a href="https://wa.me/263789575175?text=Hello%20EINEVA%20Labs" target="_blank" rel="noopener" className="whatsapp-fab" aria-label="Chat with us on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
      </a>
    </>
  );
}
