import { Hero } from '../components/Hero';
import { ServicesShowcase } from '../components/ServicesShowcase';
import { WhyAdlobo } from '../components/WhyAdlobo';
import { DualEcosystem } from '../components/DualEcosystem';
import { CTABanner } from '../components/CTABanner';

export function HomePage() {
  return (
    <>
      <Hero />
      <ServicesShowcase />
      <WhyAdlobo />
      <DualEcosystem />
      <CTABanner />
    </>
  );
}
