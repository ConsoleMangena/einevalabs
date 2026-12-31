import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { ShoppingCart, Menu, ArrowUpRight, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { useScrolledHeader } from '@/lib/motion';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { Toaster } from '@/components/ui/sonner';
import ThemeToggle from '@/components/ThemeToggle';
import { useTheme } from '@/lib/theme';

const NAV = [
  { href: '/', name: 'home', label: 'Home' },
  { href: '/services', name: 'services', label: 'Services' },
  { href: '/projects', name: 'projects', label: 'Projects' },
  { href: '/about', name: 'about', label: 'About' },
  { href: '/team', name: 'team', label: 'Team' },
  { href: '/blog', name: 'posts.index', label: 'Blog', prefix: '/blog' },
  { href: '/contact', name: 'contact', label: 'Contact' },
];

function NavAnchor({ item, children, ...props }) {
  return <Link href={item.href} prefetch {...props}>{children}</Link>;
}

function Brand({ dark = false, className = '', ...props }) {
  return (
    <Link
      href="/"
      {...props}
      className={`el-brand ${dark ? 'el-brand--dark' : ''} ${className}`.trim()}
      aria-label="EINEVA Labs home"
    >
      <img
        src={dark ? '/assets/logo/logo-mark-dark.png' : '/assets/logo/logo-mark.png'}
        alt=""
        width="30"
        height="30"
      />
      <span>
        <strong>EINEVA</strong> LABS
      </span>
    </Link>
  );
}

export default function App({ children, hero = null, flush = false }) {
  const { cartCount, flash } = usePage().props;
  const pageUrl = usePage().url;
  const [open, setOpen] = useState(false);
  const scrolled = useScrolledHeader(24);
  const { isDark } = useTheme();

  useEffect(() => {
    if (flash?.success) toast.success(flash.success);
    if (flash?.error) toast.error(flash.error);
  }, [flash?.success, flash?.error]);

  const isActive = (item) =>
    item.prefix
      ? pageUrl.startsWith(item.prefix)
      : item.href === '/'
        ? pageUrl === '/' || pageUrl.startsWith('/?')
        : pageUrl === item.href || pageUrl.startsWith(item.href + '?') || pageUrl.startsWith(item.href + '/');

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>

      <header
        className={scrolled ? 'el-topbar is-scrolled' : 'el-topbar'}
        data-scrolled={scrolled ? 'true' : 'false'}
      >
        <div className="el-topbar-inner">
          <Brand dark={isDark} />

          <nav className="el-nav" aria-label="Main">
            {NAV.map((item) => (
              <NavAnchor
                key={item.name}
                item={item}
                className="el-nav-link"
                aria-current={isActive(item) ? 'page' : undefined}
              >
                {item.label}
              </NavAnchor>
            ))}
          </nav>

          <div className="el-topbar-end">
            <Link href="/store" prefetch className="el-topbar-textlink">Marketplace</Link>

            <Link
              href="/cart"
              className="el-topbar-cart"
              aria-label={
                cartCount > 0
                  ? `Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`
                  : 'Cart'
              }
            >
              <ShoppingCart size={16} strokeWidth={2} aria-hidden="true" />
              {cartCount > 0 && <span aria-hidden="true">{cartCount}</span>}
            </Link>

            <Link href="/contact" className="el-topbar-cta">
              Get in touch
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button type="button" className="el-topbar-menu" aria-label="Open navigation menu">
                  <Menu size={20} aria-hidden="true" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Site navigation
                  </SheetDescription>
                  <SheetClose asChild>
                    <Brand dark={isDark} />
                  </SheetClose>
                </SheetHeader>
                <nav className="flex flex-col px-6 pb-6" aria-label="Mobile">
                  {NAV.map((item) => (
                    <SheetClose asChild key={item.name}>
                      <NavAnchor
                        item={item}
                        aria-current={isActive(item) ? 'page' : undefined}
                        className="el-mobile-link"
                      >
                        {item.label}
                        <ArrowRight size={14} aria-hidden="true" />
                      </NavAnchor>
                    </SheetClose>
                  ))}
                  <SheetClose asChild>
                    <Link href="/store" prefetch className="el-mobile-link">
                      Marketplace
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link
                      href="/contact"
                      className="el-btn-crimson mt-5 justify-center"
                      style={{ height: 42 }}
                    >
                      Get in touch
                      <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                    </Link>
                  </SheetClose>
                </nav>
              </SheetContent>
            </Sheet>

            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {hero}
        <div className={flush ? 'el-shell el-shell--flush' : 'el-shell'}>
          {children}
        </div>
      </main>

      <footer className="el-footer">
        <div className="el-footer-inner">
          <div className="el-footer-grid">
            <div>
              <Brand dark />
              <p className="el-footer-tagline">Secure Systems. Spatial Intelligence.</p>
              <p className="el-footer-blurb">
                Software engineering, cybersecurity, GIS, remote sensing, and tracking systems for organizations worldwide.
              </p>
              <nav className="el-footer-social" aria-label="Social media">
                <a href="https://www.linkedin.com/in/consolemangena404/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                </a>
                <a href="https://www.facebook.com/einevalabs/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                </a>
                <a href="https://github.com/einevalabs" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                </a>
              </nav>
            </div>

            <div>
              <h2 className="el-footer-heading">Services</h2>
              <ul className="el-footer-list">
                <li><Link href="/services#dept-software">Software Engineering</Link></li>
                <li><Link href="/services#dept-cyber">Cybersecurity</Link></li>
                <li><Link href="/services#dept-gis">GIS Configuration</Link></li>
                <li><Link href="/services#dept-remote-sensing">Remote Sensing</Link></li>
                <li><Link href="/services#dept-tracking">Tracking Systems</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="el-footer-heading">Company</h2>
              <ul className="el-footer-list">
                <li><Link href="/about">About</Link></li>
                <li><Link href="/projects">Projects</Link></li>
                <li><Link href="/team">Team</Link></li>
                <li><Link href="/store" prefetch>Marketplace</Link></li>
                <li><Link href="/orders/status">Order status</Link></li>
                <li><Link href="/blog" prefetch>Blog</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="el-footer-heading">Contact</h2>
              <ul className="el-footer-list">
                <li><a href="mailto:info@eineva.co.zw">info@eineva.co.zw</a></li>
                <li><a href="tel:+263789575175">+263 78 957 5175</a></li>
                <li style={{ color: 'rgba(255,255,255,0.52)' }}>Zimbabwe</li>
                <li style={{ marginTop: '0.5rem' }}>
                  <Link href="/contact" className="el-btn-crimson" style={{ height: 38, padding: '0 1.05rem', fontSize: '0.82rem' }}>
                    Start a project
                    <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="el-footer-bottom">
          <div className="el-footer-bottom-inner">
            <span>&copy; {new Date().getFullYear()} EINEVA Labs</span>
            <div className="el-footer-bottom-links">
              <Link href="/privacy">Privacy</Link>
              <Link href="/ethics">Ethics</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/263789575175?text=Hello%20EINEVA%20Labs"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
      </a>

      <Toaster />
    </>
  );
}
