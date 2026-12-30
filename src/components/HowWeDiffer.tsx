import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DIFFERENTIATORS } from '../data/services';

export function HowWeDiffer() {
  const [activeId, setActiveId] = useState(DIFFERENTIATORS[0].id);
  const current = DIFFERENTIATORS.find((d) => d.id === activeId) ?? DIFFERENTIATORS[0];

  return (
    <section id="how-we-differ" className="py-24 sm:py-32 bg-[#F7F7F8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Editorial Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#D60618]">
            How We Differ
          </span>
          <h2 className="mt-3 text-4xl sm:text-6xl font-bold text-[#111214] leading-[1.04] tracking-[-0.035em]">
            Other agencies sell silos.{' '}
            <span className="text-[#D60618]">We run one growth system.</span>
          </h2>
        </div>

        {/* Clean Underline Tabs (No Boxes) */}
        <div className="flex items-center gap-6 sm:gap-10 border-b border-black/10 overflow-x-auto no-scrollbar mb-12">
          {DIFFERENTIATORS.map((item) => {
            const isActive = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`relative pb-4 text-sm sm:text-base font-semibold whitespace-nowrap transition-colors focus:outline-none ${
                  isActive ? 'text-[#111214]' : 'text-[#525866] hover:text-[#111214]'
                }`}
              >
                <span className="font-mono text-xs text-[#D60618] mr-2">{item.number}</span>
                {item.tabLabel}
                {isActive && (
                  <motion.div
                    layoutId="differ-underline"
                    className="absolute bottom-0 inset-x-0 h-[2px] bg-[#D60618]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Open 2-Column Editorial Split */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            {/* Left: Open Typography & Clean Comparison */}
            <div className="lg:col-span-6">
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#111214] leading-[1.12] tracking-[-0.025em]">
                {current.headline}
              </h3>

              <div className="mt-8 space-y-6">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#525866] mb-1.5">
                    {current.otherAgenciesTitle}
                  </div>
                  <p className="text-base text-[#525866] leading-relaxed">
                    {current.otherAgenciesText}
                  </p>
                </div>

                <div className="border-l-2 border-[#D60618] pl-5">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#D60618] mb-1.5">
                    {current.adloboTitle}
                  </div>
                  <p className="text-base sm:text-lg text-[#111214] font-medium leading-relaxed">
                    {current.adloboText}
                  </p>
                </div>
              </div>

              {/* Clean Channels Powered + CTA */}
              <div className="mt-10 pt-8 border-t border-black/10 flex flex-wrap items-center justify-between gap-6">
                <div className="text-xs sm:text-sm text-[#525866]">
                  <span className="font-mono uppercase tracking-wider text-[#111214] font-semibold mr-2">
                    Applied across:
                  </span>
                  {current.channelsPowered.join(' · ')}
                </div>

                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111214] hover:text-[#D60618] transition-colors"
                >
                  Talk to Our Team
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right: Clean Editorial Agency Photo (No Overlays or Boxes) */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="/engine-visual.jpg"
                  alt="Adlobo Performance Marketing Strategy"
                  className="w-full h-[340px] sm:h-[420px] object-cover"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
