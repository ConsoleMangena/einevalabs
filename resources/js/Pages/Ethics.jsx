import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const SECTIONS = [
  {
    title: '1. Our Position',
    open: true,
    body: (
      <>
        <p>
          EINEVA Labs works on both sides of security. Our <strong>offensive</strong> work is penetration
          testing, red teaming, and vulnerability research. Our <strong>defensive</strong> work is
          monitoring, hardening, incident response, and secure engineering. The offensive side exists only
          to serve the defensive side.
        </p>
        <p>
          We are a research lab, not an actor in the threat economy. We do not break into systems for
          access, do not sell access or data, do not deploy ransomware, and do not build tools intended to
          harm people or infrastructure. Everything we do is meant to leave a client stronger than we
          found it.
        </p>
      </>
    ),
  },
  {
    title: '2. Authorisation Comes First',
    body: (
      <>
        <p>No offensive work begins until the following are in place and in writing:</p>
        <ul>
          <li><strong>Written permission</strong> from the asset owner or an authorised representative</li>
          <li><strong>Verified ownership</strong> of every in-scope system, so we are never testing a third party by mistake</li>
          <li><strong>A defined scope</strong> listing the exact systems, environments, and techniques covered</li>
          <li><strong>Named client contacts</strong> reachable during the engagement if something unexpected happens</li>
        </ul>
        <p>
          Verbal permission, implied permission, or an assumption that a system is "probably fine to test" is
          never sufficient. If authorisation is unclear, we pause until it is resolved in writing.
        </p>
      </>
    ),
  },
  {
    title: '3. Rules of Engagement',
    body: (
      <>
        <p>
          Every engagement has documented rules of engagement agreed before any testing occurs. These
          normally set out the testing window and time zone, the techniques that are permitted and those
          that are prohibited, the test accounts and IP addresses we will use, the escalation path, and the
          stop conditions that end testing immediately.
        </p>
        <p>
          We stay strictly inside that agreed boundary. Discovering a system that is not in scope does not
          entitle us to test it; it becomes a finding we report to the client instead.
        </p>
      </>
    ),
  },
  {
    title: '4. Minimising Impact on Operations',
    body: (
      <p>
        We are assessing your security, not disrupting your business. Our default approach is to avoid
        actions that could degrade service, corrupt data, or affect real users, even where such an action
        would technically be within scope. Destructive techniques, denial-of-service testing, and social
        engineering of your staff are excluded unless the client requests them in writing as a specific,
        separately agreed objective.
      </p>
    ),
  },
  {
    title: '5. Data Handling',
    body: (
      <p>
        Assessment evidence is sensitive and treated accordingly. We collect the minimum data needed to
        demonstrate a finding, avoid copying production or personal data unless it is strictly necessary
        and specifically agreed, encrypt evidence in transit and at rest, restrict access to the named
        engagement team, and return or securely destroy all client data and credentials on request or at
        the end of the engagement.
      </p>
    ),
  },
  {
    title: '6. Responsible Disclosure',
    body: (
      <>
        <p>
          Findings are reported to the client first, with enough detail to reproduce and fix each issue, and
          with a severity rating and a practical remediation path. We agree a disclosure timeline with the
          client so they can remediate before anything becomes public.
        </p>
        <p>
          We do not publish client details, working methods, or exploit code that would harm the client
          without their written consent. Where a vulnerability affects a system we do not own, we follow a
          coordinated disclosure process and give the owner a reasonable opportunity to fix it.
        </p>
      </>
    ),
  },
  {
    title: '7. What We Will Not Do',
    body: (
      <>
        <p>These are firm limits on our work, in any engagement and in any research we publish:</p>
        <ul>
          <li>Test, scan, or probe any system without documented authorisation</li>
          <li>Access, retain, or share customer or personal data beyond what the engagement requires</li>
          <li>Sell, trade, publish, or otherwise profit from access, credentials, exploits, or stolen data</li>
          <li>Build or deploy malware, ransomware, or wipers</li>
          <li>Conduct denial-of-service attacks, or any activity designed to degrade or deny a service, without explicit written approval naming the target, window, and rate limits</li>
          <li>Conduct surveillance on private individuals, or target members of the public</li>
          <li>Assist any party in planning, preparing, or executing an attack</li>
          <li>Hold or operate infrastructure intended to support criminal activity</li>
        </ul>
      </>
    ),
  },
  {
    title: '8. Legal and Professional Standards',
    body: (
      <p>
        We operate in accordance with applicable law, including Zimbabwe's cybercrime legislation and the
        laws of each jurisdiction in which an engagement is performed, and we work to align with recognised
        professional standards and ethical codes in the security testing field. When a request would require
        us to act outside the law, outside the agreed scope, or outside these commitments, we decline it.
      </p>
    ),
  },
  {
    title: '9. Reporting a Vulnerability in Our Systems',
    body: (
      <p>
        If you find a weakness in one of our own systems, please tell us rather than exploiting it.
        Email <a href="mailto:info@eineva.co.zw">info@eineva.co.zw</a> with a description of the issue and
        how you reproduced it. We will acknowledge your report, work to validate and fix it, and coordinate
        any public disclosure with you. We do not take legal action against researchers who act in good
        faith within this process, and we ask that you avoid accessing data, degrading service, or
        disrupting other users.
      </p>
    ),
  },
  {
    title: '10. Questions',
    body: (
      <p>
        If you need clarification about this policy, or you want to confirm the authorisation and scope of
        work we are doing for you, contact us at
        <a href="mailto:info@eineva.co.zw">info@eineva.co.zw</a> or
        <Link href="/contact">our contact page</Link>. We will put the relevant authorisation and
        scope documentation in writing on request.
      </p>
    ),
  },
];

export default function Ethics() {
  return (
    <App>
      <Head
        title="Ethics & Responsible Security Policy - EINEVA Labs"
        description="How EINEVA Labs handles offensive and defensive security work: authorisation, rules of engagement, responsible disclosure and firm limits."
      >
        <link rel="canonical" href="https://eineva.co.zw/ethics" />
        <meta property="og:url" content="https://eineva.co.zw/ethics" />
        <meta property="og:title" content="Ethics & Responsible Security Policy - EINEVA Labs" />
      </Head>

      <div className="logo">
        <img src="/assets/logo/einevalabs.png" alt="EINEVA Labs" width="150" height="150" loading="eager" style={{ maxWidth: '100%', height: 'auto', display: 'inline-block' }} />
      </div>
      <h1 className="page-title">Ethics &amp; Responsible Security Policy</h1>
      <p className="page-sub">How we handle offensive and defensive security work</p>
      <p className="legal-meta">Last updated: 29 September 2026</p>

      <Accordion type="multiple" defaultValue={SECTIONS.filter((s) => s.open).map((s) => s.title)}>
        {SECTIONS.map((s) => (
          <AccordionItem value={s.title} className="category" key={s.title}>
            <AccordionTrigger className="category-header">
              <span className="category-accent" aria-hidden="true"></span>
              <span className="category-title">{s.title}</span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="category-services category-services--prose" style={{ padding: '1.5rem 2rem', color: 'var(--color-text-dim)' }}>
                {s.body}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </App>
  );
}
