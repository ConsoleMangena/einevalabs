import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Button } from '@/components/ui/button';

export default function ServerError() {
  return (
    <App
      hero={
        <PageBanner
          eyebrow="Error 500"
          title="Something went wrong"
          subtitle="We ran into an unexpected error on our end. Please try again in a moment."
        />
      }
    >
      <Head title="Server Error" description="An unexpected error occurred on EINEVA Labs.">
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="error-code" role="status" aria-label="Error 500">500</div>
      <p className="error-msg" style={{ marginTop: '0.5rem' }}>
        If this keeps happening, let us know and we will investigate.
      </p>

      <div className="error-actions">
        <Button asChild>
          <Link href="/">Back to Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Contact Us</Link>
        </Button>
      </div>
    </App>
  );
}
