import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <App>
      <Head title="Page Not Found" description="The page you are looking for could not be found. Return to EINEVA Labs homepage or explore our capabilities.">
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="error-code" role="status" aria-label="Error 404">404</div>
      <h1 className="error-title">Page not found</h1>
      <p className="error-msg">
        The page you are looking for might have been moved, renamed, or is temporarily unavailable.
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
          <Link href="/services">Our Capabilities</Link>
        </Button>
      </div>
    </App>
  );
}
