import { Helmet } from 'react-helmet-async';
import type { SEOProps } from '@/types';
import { COMPANY } from '@/constants';

const DEFAULTS = {
  title: `${COMPANY.name} — The Modern Operating System for Education`,
  description: 'MassEduTech powers schools, universities, and enterprises with AI-driven learning platforms, ERP, and assessments trusted by 500+ institutions worldwide.',
  siteUrl: 'https://massedutech.com',
};

export function SEO({ title, description, path, children }: SEOProps) {
  const fullTitle = title ? `${title} — ${COMPANY.name}` : DEFAULTS.title;
  const desc = description ?? DEFAULTS.description;
  const url = `${DEFAULTS.siteUrl}${path ?? ''}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={COMPANY.name} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      {children}
    </Helmet>
  );
}
