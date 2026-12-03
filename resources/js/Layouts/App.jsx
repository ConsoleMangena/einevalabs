import { useEffect, useState } from 'react';
import { Link, usePage, useForm } from '@inertiajs/react';
import { ShoppingCart, Menu } from 'lucide-react';
import { toast } from 'sonner';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Toaster } from '@/components/ui/sonner';

const NAV = [
  { href: '/', name: 'home', label: 'Home' },
  { href: '/about', name: 'about', label: 'About' },
  { href: '/services', name: 'services', label: 'Services' },
  { href: '/projects', name: 'projects', label: 'Projects' },
  { href: '/team', name: 'team', label: 'Team' },
  { href: '/blog', name: 'posts.index', label: 'Blog', prefix: '/blog', plain: true },
  { href: '/contact', name: 'contact', label: 'Contact' },
];


/* Blade-rendered destinations (/store, /cart, /blog) are not Inertia pages:
   an Inertia visit to them returns 200 HTML the router can't swap, so the
   click silently does nothing. Use a plain anchor (full page load) for those. */
function NavAnchor({ item, children, ...props }) {
  if (item.plain) return <a href={item.href} {...props}>{children}</a>;
  return <Link href={item.href} prefetch {...props}>{children}</Link>;
}

function Brand({ className = '' }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 font-bold text-lg text-foreground no-underline ${className}`} aria-label="EINEVA Labs home">
      <img src="/assets/logo/einevalabs.png" alt="" width="32" height="32" />
      <span>
        EINEVA <span className="text-primary!">LABS</span>
      </span>
    </Link>
  );
}

export default function App({ children }) {
  const { cartCount, flash } = usePage().props;
  const pageUrl = usePage().url;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (flash?.success) toast.success(flash.success);
    if (flash?.error) toast.error(flash.error);
  }, [flash?.success, flash?.error]);

  const news = useForm({ email: '', botcheck: '' });
  const subscribe = (e) => {
    e.preventDefault();
    news.post('/newsletter/subscribe', { preserveScroll: true });
  };

  const isActive = (item) => (item.prefix ? pageUrl.startsWith(item.prefix) : pageUrl === item.href || pageUrl.startsWith(item.href + '?'));

  return (
    <>
      {/* Keyboard users get here first: off-screen until it takes focus. */}
      <a href="#main-content" className="skip-link">Skip to content</a>

      <header
        className={`sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md transition-shadow ${scrolled ? 'shadow-sm!' : ''}`}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-[1160px] items-center justify-between gap-4 px-4 sm:px-8">
          <Brand />

          {/* Desktop navigation */}
          <NavigationMenu viewport={false} className="max-lg:hidden">
            <NavigationMenuList>
              {NAV.map((item) => (
                <NavigationMenuItem key={item.name}>
                  <NavigationMenuLink asChild data-active={isActive(item) || undefined}>
                    <NavAnchor item={item} aria-current={isActive(item) ? 'page' : undefined}>
                      {item.label}
                    </NavAnchor>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-2">
            <Button asChild size="sm" title="EINEVA Marketplace" className="max-sm:hidden">
              <a href="/store" aria-label="EINEVA Marketplace, EINEVA Labs store">
                <ShoppingCart size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>Marketplace</span>
                <span className="sr-only">EINEVA Marketplace</span>
              </a>
            </Button>

            {cartCount > 0 && (
              <Button asChild variant="ghost" size="icon" className="relative" aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}>
                <a href="/cart">
                  <ShoppingCart size={20} strokeWidth={2} aria-hidden="true" />
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -right-1 flex min-w-4 items-center justify-center rounded-full bg-primary! px-1 text-[0.65rem] font-bold leading-none text-primary-foreground"
                  >
                    {cartCount}
                  </span>
                </a>
              </Button>
            )}

            {/* Mobile navigation */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation menu">
                  <Menu size={22} aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle>
                    <Brand />
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 px-6" aria-label="Mobile">
                  {NAV.map((item) => (
                    <SheetClose asChild key={item.name}>
                      <NavAnchor
                        item={item}
                        aria-current={isActive(item) ? 'page' : undefined}
                        className={`rounded-md px-3 py-2.5 text-[0.95rem] font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
                          isActive(item) ? 'bg-accent text-accent-foreground' : 'text-foreground/80'
                        }`}
                      >
                        {item.label}
                      </NavAnchor>
                    </SheetClose>
                  ))}
                  <SheetClose asChild>
                    <Button asChild className="mt-3 w-full">
                      <a href="/store">
                        <ShoppingCart size={16} strokeWidth={2.2} aria-hidden="true" />
                        Marketplace
                      </a>
                    </Button>
                  </SheetClose>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <div className="container">
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        <footer className="site-footer" style={{ padding: '5rem 0 2rem', marginTop: '5rem', borderTop: '1px solid var(--color-border)' }}>
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <Brand className="mb-4" />
              <p style={{ color: 'var(--color-text-dim)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>Technology research, engineering and visualisation for Africa</p>
              <div className="social" aria-label="Social media links" style={{ display: 'flex', gap: '1rem' }}>
                <a href="https://www.linkedin.com/in/consolemangena404/" target="_blank" rel="noopener" aria-label="LinkedIn" style={{ color: 'var(--color-icon)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="https://www.facebook.com/einevalabs/" target="_blank" rel="noopener" aria-label="Facebook" style={{ color: 'var(--color-icon)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="https://github.com/einevalabs" target="_blank" rel="noopener" aria-label="GitHub" style={{ color: 'var(--color-icon)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                </a>
              </div>
            </div>

            <div className="col-lg-2 col-md-3 col-6">
              <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: 'var(--color-heading)', marginBottom: '1.25rem' }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
                <li><Link href="/" style={{ color: 'var(--color-text-dim)', textDecoration: 'none' }}>Home</Link></li>
                <li><Link href="/services" style={{ color: 'var(--color-text-dim)', textDecoration: 'none' }}>Services</Link></li>
                <li><a href="/blog" style={{ color: 'var(--color-text-dim)', textDecoration: 'none' }}>Blog</a></li>
                <li><Link href="/ethics" style={{ color: 'var(--color-text-dim)', textDecoration: 'none' }}>Ethics</Link></li>
                <li><Link href="/contact" style={{ color: 'var(--color-text-dim)', textDecoration: 'none' }}>Contact Us</Link></li>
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
              <form onSubmit={subscribe} aria-label="Subscribe to newsletter" className="flex gap-2" style={{ maxWidth: 400 }}>
                <Input
                  type="email"
                  name="email"
                  placeholder="Email address..."
                  autoComplete="email"
                  required
                  value={news.data.email}
                  onChange={(e) => news.setData('email', e.target.value)}
                  className="min-w-0 flex-1 bg-card"
                />
                <input type="checkbox" name="botcheck" className="hidden" checked={!!news.data.botcheck} onChange={() => {}} readOnly tabIndex={-1} aria-hidden="true" />
                <Button type="submit" disabled={news.processing} className="shrink-0 whitespace-nowrap">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>

          <div style={{ marginTop: '4rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} EINEVA Labs. All rights reserved.</p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <Link href="/privacy" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Privacy Policy</Link>
              <Link href="/ethics" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Ethics</Link>
              <Link href="/contact" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Support</Link>
            </div>
          </div>
        </footer>
      </div>

      <a href="https://wa.me/263789575175?text=Hello%20EINEVA%20Labs" target="_blank" rel="noopener" className="whatsapp-fab" aria-label="Chat with us on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
      </a>

      <Toaster />
    </>
  );
}
