import { Head } from '@inertiajs/react';
import App from '@/Layouts/App';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { UserPlus } from 'lucide-react';

const MEMBERS = [
  {
    img: '/assets/images/profile/tpt.jpeg',
    alt: 'Tatenda Mangena, Founder and Chief Executive Officer',
    name: 'Tatenda Mangena',
    role: 'Founder & Chief Executive Officer',
    status: 'filled',
    text: "Founded EINEVA Labs to build African technical capacity across security, engineering and visualisation. Leads the lab's direction, its research agenda, and its relationships with the organisations that depend on it.",
  },
  {
    img: '/assets/images/profile/founder2.jpg',
    alt: 'Consolation Mangena, Co-Founder and Chief Technical Officer',
    name: 'Consolation Mangena',
    role: 'Co-Founder & Chief Technical Officer',
    status: 'filled',
    text: "Co-founded the lab and owns the technology across every part of it. Sets the engineering and research practice, runs the offensive and defensive security work, and leads the software and immersive CGI & film teams building the lab's own products.",
  },
  {
    role: 'Offensive Security',
    name: 'Penetration Tester',
    dept: 'cyber',
    deptLabel: 'Cybersecurity',
    text: 'Lead and execute penetration tests across web, mobile, API, cloud and network. Replicate adversary TTPs, produce findings a client can act on, and help engineering teams close them.',
    mail: 'careers@eineva.co.zw?subject=Penetration%20Tester%20Application',
  },
  {
    role: 'Software Engineering',
    name: 'Backend / API Engineer',
    dept: 'software',
    deptLabel: 'Software Engineering',
    text: "Build the services our products run on: REST and event-driven APIs, data models, and third-party integrations. Strong PHP, Python, Rust or Go, and opinions about testing. You'll work on our own product, SiteSurveyor, not just client work.",
    mail: 'careers@eineva.co.zw?subject=Backend%20API%20Engineer%20Application',
  },
  {
    role: 'Animation, Motion & Frontend Development',
    name: 'Animator & Frontend Developer',
    dept: 'three_d',
    deptLabel: 'Immersive CGI & Film',
    text: 'Animate and design motion for technical explainers: attack paths, system architectures and datasets that have to be legible, not just pretty. Then build the frontend that runs it. 3D modelling and WebGL where the brief needs them.',
    mail: 'careers@eineva.co.zw?subject=Animator%20Frontend%20Developer%20Application',
  },
];

export default function Team() {
  return (
    <App>
      <Head
        title="Team - EINEVA Labs | Technology Research, Africa"
        description="EINEVA Labs is founded by Tatenda Mangena (CEO) and Consolation Mangena (CTO) - an African technology research lab working across cybersecurity, software engineering, and immersive CGI & film. Three roles open."
      >
        <link rel="canonical" href="https://eineva.co.zw/team" />
        <meta property="og:url" content="https://eineva.co.zw/team" />
        <meta property="og:title" content="Team - EINEVA Labs | Technology Research, Africa" />
        <meta property="og:description" content="EINEVA Labs is founded by Tatenda Mangena (CEO) and Consolation Mangena (CTO). Three open roles across offensive security, software engineering, and immersive CGI & film." />
      </Head>

      <div className="logo">
        <img src="/assets/logo/einevalabs.png" alt="EINEVA Labs" width="150" height="150" loading="eager" style={{ maxWidth: '100%', height: 'auto', display: 'inline-block' }} />
      </div>
      <h1 className="page-title">Our Team</h1>
      <p className="page-sub">Two founders, three open roles. We hire specialists who want their work shipped rather than described.</p>

      <div className="team-grid">
        {MEMBERS.map((m) => (
          <Card className="team-card" key={m.name}>
            {m.img ? (
              <img src={m.img} alt={m.alt} className="team-img" width="100" height="100" loading="lazy" />
            ) : (
              <Avatar className="placeholder-img" style={{ width: 100, height: 100 }} aria-hidden="true">
                <AvatarFallback className="bg-transparent text-inherit">
                  <UserPlus size={34} strokeWidth={1.6} />
                </AvatarFallback>
              </Avatar>
            )}
            <h3 className="name">{m.name}</h3>
            <p className="role">{m.role}</p>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.7rem', alignItems: 'center' }}>
              {m.status ? (
                <span className={`status ${m.status}`} style={{ marginBottom: 0 }}>Filled</span>
              ) : (
                <>
                  <span className="dept-tag" data-dept={m.dept} style={{ marginBottom: 0 }}>{m.deptLabel}</span>
                  <span className="status vacant" style={{ marginBottom: 0 }}>Vacant</span>
                </>
              )}
            </div>
            <p>{m.text}</p>
            {!m.status && (
              <Button asChild variant="secondary" size="sm">
                <a href={`mailto:${m.mail}`}>Apply now &rarr;</a>
              </Button>
            )}
          </Card>
        ))}
      </div>

      <p className="team-note">
        We research threats, engineer the tools that defend against them, and render both so people can see what changed.
      </p>
    </App>
  );
}
