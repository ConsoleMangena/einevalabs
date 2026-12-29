import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <App
      hero={
        <PageBanner
          eyebrow="Error 404"
          title="Page not found"
          subtitle="The page you are looking for might have been moved, renamed, or is temporarily unavailable."
        />
      }
    >
      <Head title="Page Not Found" description="The page you are looking for could not be found. Return to EINEVA Labs homepage or explore our capabilities.">
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="error-code" role="status" aria-label="Error 404">404</div>
      <p className="error-msg" style={{ marginTop: '0.5rem' }}>
        Check the URL or head back to the homepage.
      </p>

      <div className="error-actions">
        <Button asChild>
          <Link href="/">Back to Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Contact Us</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/services">Our Services</Link>
        </Button>
      </div>
    </App>
  );
}
