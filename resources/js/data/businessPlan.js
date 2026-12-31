/* Customer-facing site content for EINEVA Labs.
   Clean, descriptive, and free of internal planning metrics or jargon. */

export const SITE = {
  company: 'EINEVA Labs',
  positioning: 'Technology & Geospatial Company',
  tagline: 'Secure Systems. Spatial Intelligence.',
  description:
    'Software engineering, cybersecurity, GIS configuration, remote sensing, and tracking systems that give organizations secure, real-time visibility over their operations and assets.',
  location: 'Zimbabwe',
  market: 'Global',
  email: 'info@eineva.co.zw',
  careersEmail: 'careers@eineva.co.zw',
  phone: '+263 78 957 5175',
  phoneHref: '+263789575175',
};

export const PILLARS = [
  {
    id: 'dept-software',
    slug: 'software',
    n: '01',
    title: 'Software Engineering',
    shortText:
      'Custom web & mobile apps, APIs, ERP integrations, cloud deployment, and legacy system modernization.',
  },
  {
    id: 'dept-cyber',
    slug: 'cyber',
    n: '02',
    title: 'Cybersecurity',
    shortText:
      'Penetration testing, vulnerability assessments, server hardening, Zero Trust IAM, and incident response.',
  },
  {
    id: 'dept-gis',
    slug: 'gis',
    n: '03',
    title: 'GIS Configuration',
    shortText:
      'PostgreSQL/PostGIS databases, GeoServer & QGIS Server setup, custom web maps, and offline field capture apps.',
  },
  {
    id: 'dept-remote-sensing',
    slug: 'remote_sensing',
    n: '04',
    title: 'Remote Sensing',
    shortText:
      'Sentinel-2 & Landsat analytics, NDVI/NDWI monitoring, land-change detection, and DEM terrain modeling.',
  },
  {
    id: 'dept-tracking',
    slug: 'tracking',
    n: '05',
    title: 'Tracking Systems',
    shortText:
      'Real-time GPS/IoT fleet and heavy-machinery tracking, fuel monitoring, geofencing, and encrypted telemetry.',
  },
];

export const PACKAGES = [
  {
    slug: 'fleet-asset-tracking',
    dept: 'tracking',
    name: 'Fleet & Asset Tracking',
    sector: 'Logistics & Plant Hire',
    summary:
      'GPS/telemetry hardware, branded tracking portal, fuel monitoring, geofence alerts, and encrypted cloud hosting.',
    subject: 'Fleet & Asset Tracking enquiry',
  },
  {
    slug: 'satellite-land-monitoring',
    dept: 'remote_sensing',
    name: 'Satellite & Land Monitoring',
    sector: 'Agriculture, Forestry & Mining',
    summary:
      'Private Web GIS portal with recurring Sentinel-2 satellite analytics for crop vigor, irrigation stress, and land-change detection.',
    subject: 'Satellite & Land Monitoring enquiry',
  },
  {
    slug: 'web-gis-field-mapping',
    dept: 'gis',
    name: 'Web GIS & Field Mapping',
    sector: 'Utilities, Property & NGOs',
    summary:
      'Enterprise PostGIS database, GeoServer web mapping dashboard, offline-first mobile field capture, and operator training.',
    subject: 'Web GIS & Field Mapping enquiry',
  },
  {
    slug: 'custom-software-cloud',
    dept: 'software',
    name: 'Custom Software & Cloud Build',
    sector: 'SMEs & Enterprises',
    summary:
      'Custom software platform or API integration with hardened cloud deployment, automated backups, and a pre-launch security test.',
    subject: 'Custom Software & Cloud Build enquiry',
  },
  {
    slug: 'security-assessment-hardening',
    dept: 'cyber',
    name: 'Security Assessment & Hardening',
    sector: 'Cybersecurity Engineering',
    summary:
      'Penetration testing, vulnerability assessment, encryption and access hardening, backup checks, and logging setup.',
    subject: 'Security Assessment & Hardening enquiry',
  },
];

export const PROCESS_STEPS = [
  ['01', 'Discovery', 'Understand your operations, data sources, connectivity, and security requirements.'],
  ['02', 'Build & Configure', 'Engineer software, GIS portals, satellite pipelines, or telemetry integrations.'],
  ['03', 'Harden & Deploy', 'Test security, launch reliable cloud infrastructure, and train your team.'],
  ['04', 'Support & Operate', 'Ongoing monitoring, patching, updates, and clear reporting.'],
];

export const CONTACT_TOPICS = [
  { label: 'Fleet & Asset Tracking', department: 'tracking', subject: 'Fleet & Asset Tracking enquiry' },
  { label: 'Satellite & Land Monitoring', department: 'remote_sensing', subject: 'Satellite & Land Monitoring enquiry' },
  { label: 'Web GIS & Field Mapping', department: 'gis', subject: 'Web GIS & Field Mapping enquiry' },
  { label: 'Custom Software & Cloud', department: 'software', subject: 'Custom Software & Cloud Build enquiry' },
  { label: 'Security Assessment & Hardening', department: 'cyber', subject: 'Security Assessment & Hardening enquiry' },
];

export const GITHUB_ORG_URL = 'https://github.com/einevalabs';
export const SITESURVEYOR_REPO_URL = 'https://github.com/einevalabs/sitesurveyor-framework';
