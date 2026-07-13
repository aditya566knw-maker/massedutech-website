import { SEO } from '@/components/ui/SEO';
import { Hero } from '@/components/sections/Hero';
import { TrustedBy } from '@/components/sections/TrustedBy';
import { ProductShowcase } from '@/components/sections/ProductShowcase';
import { Solutions } from '@/components/sections/Solutions';
import { Features } from '@/components/sections/Features';
import { AISection } from '@/components/sections/AISection';
import { DashboardGallery } from '@/components/sections/DashboardGallery';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Testimonials } from '@/components/sections/Testimonials';
import { Pricing } from '@/components/sections/Pricing';
import { FAQ } from '@/components/sections/FAQ';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { Newsletter } from '@/components/sections/Newsletter';

export default function Home() {
  return (
    <>
      <SEO />
      <Hero />
      <TrustedBy />
      <ProductShowcase />
      <Solutions />
      <Features />
      <AISection />
      <DashboardGallery />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <BlogPreview />
      <FAQ />
      <Newsletter />
    </>
  );
}
