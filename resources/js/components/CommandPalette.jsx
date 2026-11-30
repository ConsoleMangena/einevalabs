import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import {
  Home, Info, Wrench, FolderGit2, Users, Newspaper, ShoppingBag, Mail,
  ShieldCheck, Search, Moon, Sun, Map,
} from 'lucide-react';
import { CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from '@/components/ui/command';

const PAGES = [
  { group: 'Pages', icon: Home, label: 'Home', href: '/' },
  { group: 'Pages', icon: Info, label: 'About', href: '/about' },
  { group: 'Pages', icon: Wrench, label: 'Services', href: '/services' },
  { group: 'Pages', icon: FolderGit2, label: 'Projects', href: '/projects' },
  { group: 'Pages', icon: Map, label: 'SiteSurveyor Framework', href: '/projects/sitesurveyor' },
  { group: 'Pages', icon: Users, label: 'Team', href: '/team' },
  { group: 'Pages', icon: Newspaper, label: 'Blog', href: '/blog' },
  { group: 'Pages', icon: ShoppingBag, label: 'Marketplace', href: '/store' },
  { group: 'Pages', icon: Mail, label: 'Contact', href: '/contact' },
  { group: 'Legal', icon: ShieldCheck, label: 'Privacy Policy', href: '/privacy' },
  { group: 'Legal', icon: ShieldCheck, label: 'Ethics & Responsible Security', href: '/ethics' },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (href) => {
    setOpen(false);
    router.visit(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="topbar__search"
        aria-label="Open command palette"
        title="Search (Ctrl+K)"
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem', height: 40, padding: '0 0.75rem',
          border: '1px solid var(--color-border)', borderRadius: 9999, background: 'var(--color-bg-card)',
          color: 'var(--color-text-dim)', fontSize: '0.85rem', cursor: 'pointer', fontFamily: 'inherit',
        }}
      >
        <Search size={16} aria-hidden="true" />
        <span className="topbar__search-label">Search…</span>
        <kbd style={{ fontSize: '0.7rem', border: '1px solid var(--color-border)', borderRadius: 6, padding: '0 0.3rem', color: 'var(--color-text-muted)' }}>⌘K</kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Jump to a page…" />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>
          {['Pages', 'Legal'].map((group) => (
            <CommandGroup key={group} heading={group}>
              {PAGES.filter((p) => p.group === group).map((p) => (
                <CommandItem key={p.href} onSelect={() => go(p.href)}>
                  <p.icon size={16} aria-hidden="true" />
                  {p.label}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}
