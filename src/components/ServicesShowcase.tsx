import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Share2,
  SlidersHorizontal,
  Smartphone,
  UserCheck,
  Network,
  Search,
  ArrowRight,
  ArrowUpRight,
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
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-bold text-[#111214] leading-[1.08] tracking-[-0.03em]">
              Six ways we drive growth.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#525866] max-w-md leading-relaxed">
            Every channel is built around clear unit economics, clean attribution, and measurable customer acquisition.
          </p>
        </div>

        {/* Tactile Hover-Animated 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.id] ?? Share2;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative bg-white border border-[#E5E7EB] rounded-lg p-7 flex flex-col justify-between overflow-hidden hover:border-[#111214]/30 hover:shadow-[0_14px_30px_-10px_rgba(17,18,20,0.08)] transition-all duration-300"
              >
                {/* Crimson Top Accent Sweep on Hover */}
                <div className="absolute top-0 inset-x-0 h-[3px] bg-[#D60618] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-11 h-11 rounded-md bg-[#F4F5F7] group-hover:bg-[#111214] text-[#111214] group-hover:text-white flex items-center justify-center transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-display text-3xl font-bold text-[#E5E7EB] group-hover:text-[#D60618]/25 transition-colors select-none">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#111214]">
                    {service.name}
                  </h3>

                  <p className="mt-3 text-sm text-[#525866] leading-relaxed">
                    {service.plainExplanation}
                  </p>
                </div>

                {/* Bottom Flow + Action */}
                <div className="mt-7 pt-4 border-t border-[#F0F1F3]">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#111214]/75 mb-3 flex-wrap">
                    {service.flowSteps.map((step, i) => (
                      <span key={step} className="inline-flex items-center gap-1.5">
                        <span>{step}</span>
                        {i < 2 && <ArrowRight className="w-3 h-3 text-[#D60618]" />}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#525866]">{service.channels[0]} · {service.channels[1]}</span>
                    <Link
                      to="/contact-us"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#111214] group-hover:text-[#D60618] transition-colors"
                    >
                      Start
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
