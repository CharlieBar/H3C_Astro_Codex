import { services } from './services';

export interface NavigationLink {
  label: string;
  href: string;
}

export interface NavigationSection {
  label: string;
  links: NavigationLink[];
}

const serviceLink = (slug: string, label?: string): NavigationLink => {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service navigation slug: ${slug}`);
  return { label: label ?? service.eyebrow, href: `/services/${service.slug}/` };
};

export const serviceNavigation: NavigationSection[] = [
  {
    label: 'Clinical care',
    links: [
      serviceLink('skilled-nursing'),
      serviceLink('wound-care'),
      serviceLink('home-health-aide'),
    ],
  },
  {
    label: 'Therapy at home',
    links: [
      serviceLink('physical-therapy'),
      serviceLink('occupational-therapy'),
      serviceLink('speech-therapy'),
    ],
  },
  {
    label: 'Support',
    links: [serviceLink('medical-social-worker', 'Medical Social Services')],
  },
];

export const serviceNavigationLinks = services.map((service) => serviceLink(
  service.slug,
  service.slug === 'medical-social-worker' ? 'Medical Social Services' : undefined,
));

export const navigation = [
  { label: 'Services', href: '/services/', sections: serviceNavigation },
  { label: 'Medicare & Eligibility', href: '/medicare-home-health/' },
  { label: 'Patients & Families', href: '/patients-families/' },
  { label: 'For Professionals', href: '/healthcare-professionals/' },
  { label: 'About', href: '/about/' },
];
