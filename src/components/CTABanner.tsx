import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function CTABanner() {
  return (
    <section className="relative z-[2] bg-white py-16 sm:py-24 shadow-[0_-24px_60px_rgba(0,0,0,0.45)] border-t border-black/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="bg-gradient-to-r from-[#D60618] to-[#a80412] text-white p-10 sm:p-16 lg:p-20 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[-0.03em]">
              Ready to scale your performance?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/85 max-w-xl">
              Partner with Adlobo for Social Media, Search, Mobile, and E-commerce campaigns engineered for real business outcomes.
            </p>
          </div>

          <Link
            to="/contact-us"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-none bg-white hover:bg-[#111214] text-[#111214] hover:text-white font-display font-bold text-sm sm:text-base transition-colors shrink-0 self-start lg:self-auto"
          >
            Let’s go
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
