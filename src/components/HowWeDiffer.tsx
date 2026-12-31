import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PillarCardData {
  number: string;
  title: string;
  tagline: string;
  description: string;
  metric: string;
  theme: 'light' | 'slate' | 'dark' | 'crimson';
  stickyTop: string;
}

const PILLARS: PillarCardData[] = [
  {
    number: '01',
    title: 'Performance Marketing',
    tagline: 'Growth measured by real results, not just clicks.',
    description:
      'We focus on campaigns that bring real customers and measurable sales. Every budget is tracked clearly so you always know what is working.',
    metric: 'Real Business Results',
    theme: 'light',
    stickyTop: 'lg:top-[112px]',
  },
  {
    number: '02',
    title: 'Media Buying',
    tagline: 'The right message, in front of the right audience.',
    description:
      'We plan, buy, and manage ad placements across social, search, and mobile platforms—helping your brand reach active buyers without wasted spend.',
    metric: 'Smart Ad Placements',
    theme: 'slate',
    stickyTop: 'lg:top-[128px]',
  },
  {
    number: '03',
    title: 'Lead Generation',
    tagline: 'Quality prospects ready to talk to your team.',
    description:
      'We build clear, high-converting ad journeys that attract genuine customers and send qualified leads straight to your sales pipeline.',
    metric: 'Qualified Customer Leads',
    theme: 'dark',
    stickyTop: 'lg:top-[144px]',
  },
  {
    number: '04',
    title: 'E-commerce',
    tagline: 'Turn online shoppers into repeat buyers.',
    description:
      'From product discovery ads to checkout conversions, we help online stores grow daily orders, attract new shoppers, and scale profitably.',
    metric: 'Online Store Growth',
    theme: 'crimson',
    stickyTop: 'lg:top-[160px]',
  },
];

const THEME_STYLES: Record<
  PillarCardData['theme'],
  { card: string; num: string; sub: string; tag: string }
> = {
  light: {
    card: 'bg-white text-[#111214] border border-black/12 shadow-[0_20px_50px_-15px_rgba(17,18,20,0.10)]',
    num: 'text-[#D60618]',
    sub: 'text-[#525866]',
    tag: 'bg-[#F5F5F7] text-[#111214]',
  },
  slate: {
    card: 'bg-[#F5F5F7] text-[#111214] border border-black/12 shadow-[0_24px_54px_-15px_rgba(17,18,20,0.12)]',
    num: 'text-[#D60618]',
    sub: 'text-[#525866]',
    tag: 'bg-white text-[#111214]',
  },
  dark: {
    card: 'bg-[#111214] text-white border border-white/10 shadow-[0_28px_60px_-15px_rgba(17,18,20,0.32)]',
    num: 'text-[#D60618]',
    sub: 'text-white/75',
    tag: 'bg-white/10 text-white',
  },
  crimson: {
    card: 'bg-[#D60618] text-white border border-[#B00413] shadow-[0_30px_64px_-15px_rgba(214,6,24,0.32)]',
    num: 'text-white/85',
    sub: 'text-white/90',
    tag: 'bg-black/20 text-white',
  },
};

export function HowWeDiffer() {
  const [activeIdx, setActiveIdx] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIdx(idx);
          }
        },
        { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const progressWidth = `${((activeIdx + 1) / PILLARS.length) * 100}%`;

  return (
    <section
      id="how-we-differ"
      className="relative py-24 sm:py-32 bg-white text-[#111214] border-t border-black/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 relative">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4 }}
              className="inline-block font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#D60618]"
            >
              How We Differ
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="mt-4 font-display text-3xl sm:text-4xl xl:text-[50px] font-bold text-[#111214] leading-[1.03] tracking-[-0.03em]"
            >
              Four ways we help brands{' '}
              <span className="font-serif italic font-normal text-[#D60618]">
                grow
              </span>{' '}
              faster.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-5 text-base text-[#525866] leading-relaxed"
            >
              We keep digital marketing simple and focused—connecting performance, media buying, lead generation, and e-commerce into one clear strategy.
            </motion.p>

            {/* Active Pillar Readout + Connecting Line */}
            <div className="mt-9">
              <div className="flex items-center justify-between text-xs font-mono font-bold uppercase tracking-wider mb-3">
                <span className="text-[#111214] transition-all duration-200">
                  {PILLARS[activeIdx].number} / 04 — {PILLARS[activeIdx].title}
                </span>
              </div>

              <div className="relative h-[2px] w-full lg:w-[112%] bg-black/10 overflow-hidden">
                <div
                  style={{ width: progressWidth }}
                  className="absolute inset-y-0 left-0 bg-[#D60618] transition-all duration-300 ease-out"
                />
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#111214] hover:text-[#D60618] transition-colors"
              >
                Work with us
                <ArrowUpRight className="w-4 h-4 text-[#D60618]" />
              </Link>
            </div>
          </div>

          {/* Right Column: Native CSS Sticky Stacking Cards */}
          <div className="lg:col-span-7 relative">
            {PILLARS.map((item, idx) => {
              const styles = THEME_STYLES[item.theme];
              const isLast = idx === PILLARS.length - 1;
              return (
                <div
                  key={item.number}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  style={{ zIndex: idx + 1 }}
                  className={`lg:sticky ${item.stickyTop} ${isLast ? '' : 'pb-12 sm:pb-16'}`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35 }}
                    className={`rounded-2xl p-7 sm:p-10 ${styles.card}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                      <span className={`font-mono text-xs font-bold tracking-[0.2em] uppercase ${styles.num}`}>
                        {item.number} · Focus Area
                      </span>
                      <span
                        className={`px-3 py-1 rounded-sm font-mono text-[11px] font-semibold uppercase tracking-wider ${styles.tag}`}
                      >
                        {item.metric}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.025em]">
                      {item.title}
                    </h3>

                    <p className="mt-2 font-serif italic text-xl sm:text-2xl opacity-90">
                      {item.tagline}
                    </p>

                    <p className={`mt-5 text-sm sm:text-base leading-relaxed ${styles.sub}`}>
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
