import { Head } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';

export default function Privacy() {
  return (
    <App
      hero={
        <PageBanner
          eyebrow="Legal · Updated December 2026"
          title="Privacy Policy"
          subtitle="How EINEVA Labs collects, uses, and protects your information."
        />
      }
    >
      <Head
        title="Privacy Policy - EINEVA Labs"
        description="Privacy policy for EINEVA Labs - how we collect, use, and protect information when you visit our website or contact us."
      >
        <link rel="canonical" href="https://eineva.co.zw/privacy" />
        <meta property="og:url" content="https://eineva.co.zw/privacy" />
        <meta property="og:title" content="Privacy Policy - EINEVA Labs" />
        <meta property="og:description" content="How EINEVA Labs collects, secures, and protects your information." />
        <meta name="robots" content="index, follow" />
      </Head>

      <div className="legal-section">
        <h2>1. Introduction</h2>
        <p>
          EINEVA Labs (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) respects your privacy. This policy explains what information we collect when you visit <a href="https://eineva.co.zw">eineva.co.zw</a>, place an order through the Marketplace, or contact our team.
        </p>
      </div>

      <div className="legal-section">
        <h2>2. Information We Collect</h2>
        <ul>
          <li><strong>Contact &amp; Quote Forms:</strong> Name, email, selected service, subject, and message submitted through our enquiry forms.</li>
          <li><strong>Newsletter Subscriptions:</strong> Email address submitted voluntarily for updates.</li>
          <li><strong>Marketplace Orders:</strong> Email address for receipts and order fulfilment details handled via our payment processor (Pesepay); we do not store payment card or mobile-money credentials.</li>
          <li><strong>Standard Server Logs:</strong> IP address, browser metadata, referrer, and timestamps retained to maintain security and diagnose technical issues.</li>
        </ul>
      </div>

      <div className="legal-section">
        <h2>3. How We Protect Information</h2>
        <ul>
          <li>Encrypted connections (TLS) across web and API traffic.</li>
          <li>Access controls restricting enquiry and operational records to authorised staff.</li>
          <li>Regular backups and server hardening across our hosting infrastructure.</li>
        </ul>
        <p>We do not sell, rent, or trade your personal information to third parties.</p>
      </div>

      <div className="legal-section">
        <h2>4. Third-Party Services</h2>
        <ul>
          <li><strong>Google Analytics (GA4):</strong> Google Analytics 4 (gtag.js, measurement ID G-LWDW7M7KBX) loads on every page of this site to help us understand aggregate traffic and page usage patterns. This site does not offer an in-site consent prompt or analytics opt-out; you can block Google Analytics through your browser&apos;s privacy controls or a content blocker.</li>
          <li><strong>Web3Forms:</strong> Processes outbound notification emails for contact and newsletter submissions (<a href="https://web3forms.com/privacy" target="_blank" rel="noopener">Web3Forms privacy policy</a>).</li>
          <li><strong>Pesepay:</strong> Processes Marketplace checkout payments and verification callbacks.</li>
          <li><strong>Hosting Provider:</strong> Serves the website and stores standard request logs.</li>
        </ul>
      </div>

      <div className="legal-section">
        <h2>5. Data Retention &amp; Your Rights</h2>
        <p>
          We retain enquiry and newsletter records only as long as needed to respond to you or until you ask us to delete them. You can request a copy, correction, or deletion of your information, or unsubscribe at any time, by emailing <a href="mailto:info@eineva.co.zw">info@eineva.co.zw</a>.
        </p>
      </div>

      <div className="legal-section">
        <h2>6. Contact</h2>
        <p>
          EINEVA Labs · Zimbabwe · <a href="mailto:info@eineva.co.zw">info@eineva.co.zw</a> · <a href="tel:+263789575175">+263 78 957 5175</a>.
        </p>
      </div>
    </App>
  );
}
