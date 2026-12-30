/** Verified facts only. Source: content.md. */
export const site = {
  name: 'Shaffna Mushtaq',
  role: 'Quality Assurance Analyst',
  location: 'Chennai, India',
  headline: 'Building confidence in software through systematic quality assurance.',
  intro:
    "I'm Shaffna Mushtaq, a Software Test Engineer working across web applications, mobile applications, SaaS platforms and CRM systems. I focus on identifying defects, validating workflows and helping deliver reliable digital experiences through manual and automation testing.",
  closing:
    "Quality is not just about finding defects. It's about understanding how software should work — and validating that it does.",
  email: 'shanavasshaffna@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shaffna-mushtaq',
  github: 'https://github.com/shaffna',
  resume:
    'https://docs.google.com/document/d/1Bk_aKlgVXOFSjKwqoH8bEFo34rZKZ2YZ/edit?usp=sharing',
};

/** Prefix root-relative paths with Astro's configured base URL (for subpath hosts like GitHub Pages). */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => {
  if (!path || path === '/') return `${base}/`;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
};

export const nav = [
  { label: 'Info', href: '/info' },
  { label: 'Approach', href: '/approach' },
  { label: 'Index', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

/**
 * Conversion rate: the only number allowed on the homepage.
 * UNPUBLISHED. No verified figure exists. While this is null nothing renders.
 * Supply all four fields to publish it.
 */
export interface ConversionRate {
  value: string;
  period: string;
  denominator: string;
  source: string;
}
export const conversionRate: ConversionRate | null = null as ConversionRate | null;

/**
 * Portrait used in the homepage hero, preloader center frame, and social preview.
 */
export const portrait: { src: string; alt: string } | null = {
  src: '/portrait.jpg',
  alt: 'Shaffna Mushtaq',
};
