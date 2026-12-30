import {
  Share2,
  SlidersHorizontal,
  Smartphone,
  UserCheck,
  Network,
  Search,
} from 'lucide-react';
import { SERVICES } from '../data/services';

const ICON_MAP: Record<string, typeof Share2> = {
  'social-media': Share2,
  'media-buying': SlidersHorizontal,
  'mobile-advertising': Smartphone,
  'lead-generation': UserCheck,
  'affiliate-marketing': Network,
  'search-advertising': Search,
};

export function ServicesShowcase() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-white border-t border-[#ECEEF1]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Editorial Heading */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold text-[#111214] leading-[1.1] tracking-[-0.03em]">
            What we do
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#525866] leading-relaxed">
            Six performance channels engineered to acquire, convert, and retain customers—without wasted ad spend.
          </p>
        </div>

        {/* Borderless 3x2 Editorial Grid (IdeaClan-inspired clean breathing room) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.id] ?? Share2;
            return (
              <div key={service.id} className="group">
                {/* Bespoke Icon Anchor */}
                <div className="relative w-12 h-12 mb-6 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-md bg-[#F4F5F7] group-hover:bg-[#D60618]/[0.08] transition-colors duration-200 rotate-3 group-hover:rotate-0" />
                  <Icon className="relative w-5 h-5 text-[#111214] group-hover:text-[#D60618] transition-colors duration-200" />
                </div>

                <h3 className="font-display text-xl font-bold text-[#111214]">
                  {service.name}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-[#525866] leading-relaxed">
                  {service.plainExplanation}
                </p>

                <div className="mt-4 text-xs font-medium text-[#111214]/70">
                  {service.channels.join('  ·  ')}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
