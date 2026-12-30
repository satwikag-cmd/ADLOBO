import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search, Smartphone, Share2, CheckCircle2 } from 'lucide-react';

const PREVIEW_TABS = [
  {
    id: 'social',
    label: 'Social Media',
    icon: Share2,
    badge: 'Meta · LinkedIn · YouTube',
    headline: 'Scroll-Stopping Creative',
    sub: 'Full-funnel video & static hooks engineered for thumb-stop and direct conversion.',
    cta: 'Shop Collection',
    tag: 'D2C & Brand Scale',
  },
  {
    id: 'search',
    label: 'Search Ads',
    icon: Search,
    badge: 'Google · Bing · Shopping',
    headline: 'High-Intent Capture',
    sub: 'Exact-match keyword bidding that puts your offer first at the moment of purchase.',
    cta: 'Get Instant Quote',
    tag: 'FinTech & B2B LeadGen',
  },
  {
    id: 'mobile',
    label: 'Mobile App',
    icon: Smartphone,
    badge: 'In-App · OEM · MMP',
    headline: 'High-LTV User Acquisition',
    sub: 'Fraud-filtered installs and post-install event optimization via AppsFlyer & Adjust.',
    cta: 'Install App',
    tag: 'Apps & Gaming',
  },
];

const TICKER_ITEMS = [
  'SOCIAL MEDIA MARKETING',
  'MEDIA BUYING',
  'MOBILE ADVERTISING',
  'LEAD GENERATION',
  'AFFILIATE MARKETING',
  'SEARCH ADVERTISING',
];

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PREVIEW_TABS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const current = PREVIEW_TABS[activeIdx];
  const ActiveIcon = current.icon;

  return (
    <section id="top" className="relative pt-28 sm:pt-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Bold Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-bold text-[#111214] leading-[1.05] tracking-[-0.035em]">
              Where ambitious brands meet{' '}
              <span className="text-[#D60618]">measurable</span> demand.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#525866] leading-relaxed max-w-xl">
              ADLOBO Media Private Limited drives scalable customer acquisition across social, search, mobile, programmatic media buying, lead generation, and affiliate networks.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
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

          {/* Right: Interactive Live Channel Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="bg-[#111214] text-white rounded-lg p-6 sm:p-7 relative overflow-hidden shadow-xl">
              {/* Subtle ambient glow */}
              <div
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-25 blur-3xl"
                style={{ background: '#D60618' }}
              />

              {/* Interactive Channel Switcher Pills */}
              <div className="relative flex items-center gap-1.5 p-1 rounded-md bg-white/10 mb-6">
                {PREVIEW_TABS.map((tab, i) => {
                  const Icon = tab.icon;
                  const active = i === activeIdx;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded text-xs font-medium transition-all focus:outline-none ${
                        active
                          ? 'bg-white text-[#111214]'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Live Ad Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="relative bg-white text-[#111214] rounded-md p-5"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded bg-[#111214] text-white flex items-center justify-center">
                        <ActiveIcon className="w-4 h-4 text-[#D60618]" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#111214]">{current.tag}</div>
                        <div className="text-[11px] text-[#525866]">{current.badge}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded bg-[#D60618]/10 text-[#D60618]">
                      Sponsored
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#111214]">
                    {current.headline}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#525866] leading-relaxed">
                    {current.sub}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#ECEEF1] flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Verified Attribution
                    </span>
                    <span className="px-3.5 py-1.5 rounded bg-[#111214] text-white text-xs font-semibold">
                      {current.cta}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Crisp Kinetic Capability Ticker */}
      <div className="border-y border-[#E5E7EB] bg-[#F8F8F9] py-3.5 overflow-hidden">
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
