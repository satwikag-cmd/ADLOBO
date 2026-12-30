import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';

export function ServicesShowcase() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 pb-10 border-b border-[#E5E7EB]">
          <div className="max-w-3xl">
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#D60618]">
              Core Growth Channels
            </span>
            <h2 className="mt-3 text-4xl sm:text-6xl font-bold text-[#111214] leading-[1.04] tracking-[-0.035em]">
              Four core channels.{' '}
              <span className="text-[#525866]">Media buying &amp; leadgen built in.</span>
            </h2>
          </div>
          <p className="text-base text-[#525866] max-w-md leading-relaxed">
            We don’t treat media buying or lead generation as separate add-ons—they are engineered directly inside every channel we run.
          </p>
        </div>

        {/* Open 2-Column Editorial List (No Heavy Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group pb-10 border-b border-[#E5E7EB] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <span className="font-mono text-sm font-bold text-[#D60618]">
                    {service.number}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#525866]">
                    {service.models.join(' · ')}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111214] group-hover:text-[#D60618] transition-colors tracking-[-0.02em]">
                  {service.name}
                </h3>

                <p className="mt-3 text-base text-[#525866] leading-relaxed">
                  {service.plainExplanation}
                </p>

                <p className="mt-5 text-xs sm:text-sm font-medium text-[#111214]">
                  <span className="text-[#525866] font-normal">Includes: </span>
                  {service.includedCapabilities.join('  ·  ')}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-end">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#111214] group-hover:text-[#D60618] transition-colors"
                >
                  Start Campaign
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
