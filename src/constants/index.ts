import type { NavItem } from '@/types';

export const ROUTES = {
  home: '/',
  about: '/about',
  solutions: '/solutions',
  products: '/products',
  institutions: '/institutions',
  students: '/students',
  corporate: '/corporate-training',
  resources: '/resources',
  blog: '/blog',
  careers: '/careers',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Solutions',
    path: ROUTES.solutions,
    children: [
      { label: 'Institutions', path: ROUTES.institutions },
      { label: 'Students', path: ROUTES.students },
      { label: 'Corporate Training', path: ROUTES.corporate },
    ],
  },
  { label: 'Products', path: ROUTES.products },
  { label: 'Resources', path: ROUTES.resources },
  { label: 'Blog', path: ROUTES.blog },
  { label: 'About', path: ROUTES.about },
];

export const COMPANY = {
  name: 'MassEduTech',
  tagline: 'The modern operating system for education.',
  email: 'hello@massedutech.com',
  phone: '+1 (415) 555-0180',
  address: '525 Market Street, San Francisco, CA 94105',
  social: {
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    github: 'https://github.com',
    youtube: 'https://youtube.com',
  },
} as const;
