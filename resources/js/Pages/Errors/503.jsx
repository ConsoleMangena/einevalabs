import { Head } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';

export default function ServiceUnavailable() {
  return (
    <App
      hero={
        <PageBanner
          eyebrow="Error 503"
          title="Temporarily unavailable"
          subtitle="We are performing quick maintenance to keep things fast and reliable. Please check back shortly."
        />
      }
    >
      <Head title="Maintenance" description="EINEVA Labs is temporarily unavailable for maintenance.">
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="error-code" role="status" aria-label="Error 503">503</div>
      <p className="error-msg" style={{ marginTop: '0.5rem' }}>
        For urgent enquiries, reach us at <a href="mailto:info@eineva.co.zw">info@eineva.co.zw</a> or +263 78 957 5175.
      </p>
    </App>
  );
}
