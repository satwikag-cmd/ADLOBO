import { Hero } from '../components/Hero';
import { ServicesShowcase } from '../components/ServicesShowcase';
import { DualEcosystem } from '../components/DualEcosystem';
import { CTABanner } from '../components/CTABanner';

export function HomePage() {
  return (
    <>
      <Hero />
      <ServicesShowcase />
      <DualEcosystem />
      <CTABanner />
    </>
  );
}
