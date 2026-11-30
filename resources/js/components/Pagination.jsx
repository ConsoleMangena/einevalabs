import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* Minimal prev/next pager for Laravel paginators passed as Inertia props.
   Replaces the blade $paginator->links() (whose default Tailwind views carry
   Bootstrap-blue focus classes). */
export default function Pagination({ paginator }) {
  if (!paginator || paginator.last_page <= 1) return null;

  return (
    <nav className="mt-5 flex items-center justify-center gap-2" aria-label="Pagination">
      {paginator.prev_page_url ? (
        <Button asChild variant="outline" size="sm">
          <Link href={paginator.prev_page_url} aria-label="Previous page">
            <ChevronLeft size={16} aria-hidden="true" /> Prev
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled>
          <ChevronLeft size={16} aria-hidden="true" /> Prev
        </Button>
      )}
      <span className="px-2 text-sm text-muted-foreground" aria-current="page">
        Page {paginator.current_page} of {paginator.last_page}
      </span>
      {paginator.next_page_url ? (
        <Button asChild variant="outline" size="sm">
          <Link href={paginator.next_page_url} aria-label="Next page">
            Next <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled>
          Next <ChevronRight size={16} aria-hidden="true" />
        </Button>
      )}
    </nav>
  );
}
