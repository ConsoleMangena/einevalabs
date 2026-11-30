import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';

export default function NotFound() {
  return (
    <App>
      <Head title="Page Not Found" description="The page you are looking for could not be found. Return to EINEVA Labs homepage or explore our capabilities.">
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="logo">
        <img src="/assets/logo/einevalabs.png" alt="EINEVA Labs" width="150" height="150" loading="eager" style={{ maxWidth: '100%', height: 'auto', display: 'inline-block' }} />
      </div>

      <div className="error-code" role="status" aria-label="Error 404">404</div>
      <h1 className="error-title">Page not found</h1>
      <p className="error-msg">
        The page you are looking for might have been moved, renamed, or is temporarily unavailable.
        Check the URL or head back to the homepage.
      </p>

      <div className="error-actions">
        <Link href="/" className="primary">Back to Home</Link>
        <Link href="/contact">Contact Us</Link>
        <Link href="/services">Our Capabilities</Link>
      </div>
    </App>
  );
}
