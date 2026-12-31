import { Link } from '@inertiajs/react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* Numbered pager for Laravel paginators passed as Inertia props.
   Replaces the blade $paginator->links() (whose default Tailwind views carry
   Bootstrap-blue focus classes).

   Unavailable Prev/Next use aria-disabled + a click guard instead of the
   disabled attribute: a disabled button drops out of the tab order entirely,
   while aria-disabled keeps it keyboard-focusable and announced as
   unavailable. */
export default function Pagination({ paginator }) {
  if (!paginator || paginator.last_page <= 1) return null;

  const guardDisabled = (e) => e.preventDefault();

  /* Numbered entries come from the paginator's own links array (numeric
     labels plus "..." gap entries) so the URLs keep whatever query string
     the server generated. Fall back to building them from
     current_page/last_page when the array is absent. */
  const linkItems = (paginator.links ?? []).filter(
    (link) => /^\d+$/.test(link.label) || link.label === '...'
  );
  const items =
    linkItems.length > 0
      ? linkItems
      : Array.from({ length: paginator.last_page }, (_, i) => ({
          url: `${paginator.path}?page=${i + 1}`,
          label: String(i + 1),
          active: i + 1 === paginator.current_page,
        }));

  return (
    <nav className="mt-5 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      {paginator.prev_page_url ? (
        <Button asChild variant="outline" size="sm">
          <Link href={paginator.prev_page_url} aria-label="Previous page">
            <ChevronLeft size={16} aria-hidden="true" /> Prev
          </Link>
        </Button>
      ) : (
        <Button
          variant="outline"
          size="sm"
          aria-disabled="true"
          onClick={guardDisabled}
          className="cursor-not-allowed opacity-50"
        >
          <ChevronLeft size={16} aria-hidden="true" /> Prev
        </Button>
      )}

      {items.map((item, i) =>
        item.label === '...' ? (
          <span key={`gap-${i}`} className="px-1 text-sm text-muted-foreground" aria-hidden="true">
            …
          </span>
        ) : (
          <Link
            key={item.label}
            href={item.url ?? `${paginator.path}?page=${item.label}`}
            aria-current={item.active ? 'page' : undefined}
            className={cn(
              buttonVariants({ variant: item.active ? 'secondary' : 'outline', size: 'sm' }),
              'px-3'
            )}
          >
            {item.label}
          </Link>
        )
      )}

      {paginator.next_page_url ? (
        <Button asChild variant="outline" size="sm">
          <Link href={paginator.next_page_url} aria-label="Next page">
            Next <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </Button>
      ) : (
        <Button
          variant="outline"
          size="sm"
          aria-disabled="true"
          onClick={guardDisabled}
          className="cursor-not-allowed opacity-50"
        >
          Next <ChevronRight size={16} aria-hidden="true" />
        </Button>
      )}

      {/* Status text only — a non-interactive element must not carry
          aria-current. */}
      <span className="px-2 text-sm text-muted-foreground">
        Page {paginator.current_page} of {paginator.last_page}
      </span>
    </nav>
  );
}
