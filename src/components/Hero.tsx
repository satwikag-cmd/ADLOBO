import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search, Smartphone, Share2 } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-white overflow-hidden">
      {/* Subtle radial ambient warmth */}
      <div
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[900px] h-[480px] rounded-full opacity-[0.045] blur-3xl"
        style={{ background: 'radial-gradient(circle, #D60618 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        {/* Centered Editorial Statement */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold text-[#111214] leading-[1.06] tracking-[-0.035em]">
            Where ambitious brands meet{' '}
            <span className="text-[#D60618]">measurable</span> demand.
          </h1>

          <p className="mt-6 text-base sm:text-xl text-[#525866] leading-relaxed max-w-2xl mx-auto">
            ADLOBO Media Private Limited connects advertisers and publishers across social, search, mobile, programmatic media buying, lead generation, and affiliate marketing.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#111214] hover:bg-[#D60618] text-white font-medium text-sm transition-colors duration-200"
            >
              Partner With Us
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <a
              href="#services"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-white hover:bg-[#F8F8F9] text-[#111214] font-medium text-sm border border-[#D1D5DB] transition-colors"
            >
              Explore Services
              <ArrowRight className="w-4 h-4 text-[#525866]" />
            </a>
          </div>
        </motion.div>

        {/* Asymmetric Visual Media Composition (Real Channel Previews, Zero Fake Stats) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
        >
          {/* Left Tile: Search & Intent Frame */}
          <div className="md:col-span-4 bg-[#F8F8F9] rounded-lg p-6 border border-[#ECEEF1]">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#525866] mb-4">
              <Search className="w-4 h-4 text-[#D60618]" />
              <span>Search &amp; Intent Capture</span>
            </div>
            <div className="bg-white rounded-md p-4 border border-[#E5E7EB] space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#111214] text-white">
                  Ad
                </span>
                <div className="h-2.5 w-36 rounded bg-[#111214]/15" />
              </div>
              <div className="h-3 w-4/5 rounded bg-[#111214]/80" />
              <div className="h-2 w-full rounded bg-[#525866]/20" />
              <div className="h-2 w-2/3 rounded bg-[#525866]/20" />
            </div>
            <p className="mt-4 text-xs text-[#525866] leading-relaxed">
              High-intent keyword bidding with ad-to-landing-page relevance.
            </p>
          </div>

          {/* Center Elevated Frame: Brand Mark + Mobile & Social Feed */}
          <div className="md:col-span-4 bg-[#111214] text-white rounded-lg p-7 relative overflow-hidden">
            {/* Subtle halftone-inspired dot pattern */}
            <div
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage: 'radial-gradient(#FFFFFF 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            />
            <div className="relative flex items-center justify-between mb-6">
              <div className="w-10 h-10 rounded-md bg-white p-1.5 flex items-center justify-center">
                <img src="/favicon.png" alt="ADLOBO" className="w-full h-full object-contain" />
              </div>
              <div className="flex items-center gap-1.5 text-xs text-white/70">
                <Smartphone className="w-4 h-4 text-[#D60618]" />
                <span>Mobile &amp; In-App</span>
              </div>
            </div>

            <div className="relative bg-white/10 backdrop-blur-xs rounded-md p-4 border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#D60618]" />
                  <div className="h-2.5 w-20 rounded bg-white/60" />
                </div>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-white text-[#111214]">
                  Install
                </span>
              </div>
              <div className="h-20 rounded bg-gradient-to-br from-white/15 to-white/5 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-[#D60618]/90 flex items-center justify-center">
                  <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[9px] border-l-white border-b-[5px] border-b-transparent ml-0.5" />
                </div>
              </div>
            </div>

            <p className="relative mt-5 text-xs text-white/70 leading-relaxed">
              MMP-verified user acquisition across in-app, OEM, and programmatic mobile inventory.
            </p>
          </div>

          {/* Right Tile: Social & Native Creative Frame */}
          <div className="md:col-span-4 bg-[#F8F8F9] rounded-lg p-6 border border-[#ECEEF1]">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#525866] mb-4">
              <Share2 className="w-4 h-4 text-[#D60618]" />
              <span>Social &amp; Native Creative</span>
            </div>
            <div className="bg-white rounded-md p-4 border border-[#E5E7EB] space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#111214]" />
                <div className="space-y-1">
                  <div className="h-2.5 w-24 rounded bg-[#111214]/75" />
                  <div className="h-2 w-14 rounded bg-[#525866]/25" />
                </div>
              </div>
              <div className="h-14 rounded bg-[#F3F4F6] border border-[#E5E7EB] flex items-center px-3 justify-between">
                <div className="h-2.5 w-28 rounded bg-[#111214]/20" />
                <div className="px-2.5 py-1 rounded bg-[#D60618] text-[10px] font-medium text-white">
                  Learn More
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs text-[#525866] leading-relaxed">
              Creative-led campaigns across Meta, LinkedIn, YouTube, and native publisher feeds.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
