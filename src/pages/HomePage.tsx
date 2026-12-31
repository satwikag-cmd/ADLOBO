import { Hero } from '../components/Hero';
import { HowWeDiffer } from '../components/HowWeDiffer';
import { ServicesShowcase } from '../components/ServicesShowcase';
import { GrowthArchitecture } from '../components/GrowthArchitecture';
import { Testimonials } from '../components/Testimonials';
import { CTABanner } from '../components/CTABanner';

export function HomePage() {
  return (
    <>
      <Hero />
      <HowWeDiffer />
      <ServicesShowcase />
      {/* Curtain-layered finale: Testimonials + CTABanner slide over sticky GrowthArchitecture */}
      <div className="relative">
        <GrowthArchitecture />
        <Testimonials />
        <CTABanner />
      </div>
    </>
  );
}
