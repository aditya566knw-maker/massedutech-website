import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { AboutStory } from '@/components/sections/AboutStory';
import { Values } from '@/components/sections/Values';
import { Milestones } from '@/components/sections/Milestones';
import { CTABand } from '@/components/sections/CTABand';

export default function About() {
  return (
    <>
      <SEO title="About" description="Meet the team rebuilding the software layer of education for 500+ institutions in 40 countries." path="/about" />
      <PageHero
        eyebrow="About MassEduTech"
        title="Software that respects the people who use it."
        subtitle="We build for the teacher at 6 a.m. grading papers, the registrar the night before enrollment, and the student refreshing their grade. Every decision starts with them."
      />
      <AboutStory />
      <Values />
      <Milestones />
      <CTABand title="Come build with us." subtitle="We are hiring engineers, designers, and educators across six offices." primaryLabel="See Open Roles" primaryTo="/careers" secondaryLabel="Read Our Blog" secondaryTo="/blog" />
    </>
  );
}
