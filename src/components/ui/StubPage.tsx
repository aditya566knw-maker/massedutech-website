import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { CTABand } from '@/components/sections/CTABand';

interface Props {
  title: string;
  eyebrow: string;
  subtitle: string;
  path: string;
  seoTitle?: string;
}

export function StubPage({ title, eyebrow, subtitle, path, seoTitle }: Props) {
  return (
    <>
      <SEO title={seoTitle ?? title} description={subtitle} path={path} />
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} />
      <CTABand />
    </>
  );
}
