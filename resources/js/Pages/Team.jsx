import { Head } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { UserPlus } from 'lucide-react';
import { SITE } from '@/data/businessPlan';

const LEADERSHIP = [
  {
    img: '/assets/images/profile/founder2.jpg',
    alt: 'Consolation Mangena, Founder and Chief Executive Officer',
    name: 'Consolation Mangena',
    role: 'Founder & Chief Executive Officer',
    text: 'Founded EINEVA Labs and leads strategy, client partnerships, and engineering architecture across software engineering, cybersecurity, GIS configuration, remote sensing, and tracking systems.',
  },
];

const OPEN_ROLES = [
  {
    name: 'Full-Stack / Geospatial Engineer',
    dept: 'software',
    deptLabel: 'Software & GIS',
    text: 'Web portals, APIs, PostGIS/GeoServer deployments, and telemetry services using Python, TypeScript, Laravel, Go, or Rust.',
    mail: 'careers@eineva.co.zw?subject=Full-Stack%20Geospatial%20Engineer%20Application',
  },
  {
    name: 'Cybersecurity Engineer',
    dept: 'cyber',
    deptLabel: 'Cybersecurity',
    text: 'Authorised web, API, mobile, and cloud penetration tests, vulnerability assessments, and infrastructure hardening.',
    mail: 'careers@eineva.co.zw?subject=Cybersecurity%20Engineer%20Application',
  },
  {
    name: 'Remote Sensing & GIS Analyst',
    dept: 'remote_sensing',
    deptLabel: 'Remote Sensing',
    text: 'Sentinel-2 and Landsat analytics (GDAL, rasterio, geopandas), NDVI/NDWI reporting, and client GIS data onboarding.',
    mail: 'careers@eineva.co.zw?subject=Remote%20Sensing%20Analyst%20Application',
  },
];

export default function Team() {
  return (
    <App
      hero={
        <PageBanner
          eyebrow="People"
          title="Our Team"
          subtitle="Engineering-led technology and geospatial specialists building secure systems for organizations worldwide."
        />
      }
    >
      <Head
        title="Meet the Team | EINEVA Labs Technology & Geospatial Experts"
        description={SITE.description}
      >
        <link rel="canonical" href="https://eineva.co.zw/team" />
        <meta property="og:url" content="https://eineva.co.zw/team" />
        <meta property="og:title" content="Team - EINEVA Labs" />
        <meta property="og:description" content="Leadership and open engineering roles at EINEVA Labs." />
      </Head>

      <h2 className="m-h2" style={{ marginBottom: '1.5rem' }}>Leadership</h2>
      <div className="team-grid" style={{ marginBottom: '3.5rem', maxWidth: 680 }}>
        {LEADERSHIP.map((m) => (
          <Card className="team-card" key={m.name}>
            <img src={m.img} alt={m.alt} className="team-img" width="96" height="96" loading="lazy" />
            <h3 className="name">{m.name}</h3>
            <p className="role">{m.role}</p>
            <p style={{ marginBottom: 0 }}>{m.text}</p>
          </Card>
        ))}
      </div>

      <h2 className="m-h2" style={{ marginBottom: '1.5rem' }}>Open Roles</h2>
      <div className="team-grid" style={{ marginBottom: '1rem' }}>
        {OPEN_ROLES.map((m) => (
          <Card className="team-card" key={m.name}>
            <Avatar className="placeholder-img" style={{ width: 80, height: 80 }} aria-hidden="true">
              <AvatarFallback className="bg-transparent text-inherit">
                <UserPlus size={26} strokeWidth={1.6} />
              </AvatarFallback>
            </Avatar>
            <h3 className="name">{m.name}</h3>
            <span className="dept-tag" data-dept={m.dept} style={{ alignSelf: 'flex-start', marginBottom: '0.85rem' }}>
              {m.deptLabel}
            </span>
            <p>{m.text}</p>
            <Button asChild variant="secondary" size="sm" style={{ marginTop: 'auto' }}>
              <a href={`mailto:${m.mail}`}>Apply now &rarr;</a>
            </Button>
          </Card>
        ))}
      </div>
    </App>
  );
}
