import { Hero } from '../components/Hero';
import { HowWeDiffer } from '../components/HowWeDiffer';
import { ServicesShowcase } from '../components/ServicesShowcase';
import { GrowthArchitecture } from '../components/GrowthArchitecture';
import { CTABanner } from '../components/CTABanner';

export function HomePage() {
  return (
    <>
      <Hero />
      <HowWeDiffer />
      <ServicesShowcase />
      {/* Curtain-layered finale: CTABanner slides over sticky GrowthArchitecture */}
      <div className="relative">
        <GrowthArchitecture />
        <CTABanner />
      </div>
    </>
  );
}
