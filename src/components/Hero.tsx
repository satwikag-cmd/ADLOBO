import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const TICKER_ITEMS = [
  'SOCIAL MEDIA MARKETING',
  'SEARCH ADVERTISING',
  'MOBILE ADVERTISING',
  'AFFILIATE MARKETING',
  'PERFORMANCE MEDIA BUYING',
  'VERIFIED LEAD GENERATION',
];

export function Hero() {
  return (
    <section id="top" className="relative pt-28 sm:pt-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-20 sm:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Oversized Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#D60618] mb-5">
              Performance Marketing · Global Scale
            </span>

            <h1 className="text-5xl sm:text-7xl lg:text-[74px] xl:text-[82px] font-bold text-[#111214] leading-[0.98] tracking-[-0.04em]">
              Where ambitious brands meet{' '}
              <span className="text-[#D60618]">measurable</span> demand.
            </h1>

            <p className="mt-7 text-base sm:text-xl text-[#525866] leading-relaxed max-w-xl">
              Adlobo turns Social, Search, Mobile, and Affiliate channels into one unified growth engine—with precision media buying and verified lead generation built in.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-md bg-[#111214] hover:bg-[#D60618] text-white font-semibold text-sm sm:text-base transition-colors duration-200"
              >
                Partner With Us
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href="#how-we-differ"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-md bg-white hover:bg-[#F8F8F9] text-[#111214] font-semibold text-sm sm:text-base border border-[#D1D5DB] transition-colors"
              >
                How We Differ
                <ArrowRight className="w-4 h-4 text-[#D60618]" />
              </a>
            </div>
          </motion.div>

          {/* Right: Clean Editorial Agency Photo (Zero Nested Boxes) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/hero-visual.jpg"
                alt="Adlobo Performance Marketing Studio"
                className="w-full h-[360px] sm:h-[460px] lg:h-[520px] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Crisp Kinetic Capability Ticker */}
      <div className="border-y border-[#E5E7EB] bg-[#F8F8F9] py-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-10">
              <span className="font-display text-xs sm:text-sm font-bold tracking-wider text-[#111214]">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D60618]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
