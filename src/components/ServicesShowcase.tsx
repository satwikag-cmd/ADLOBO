import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';

export function ServicesShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxShift, setMaxShift] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);

  // Measure exact horizontal overflow so the track glides 1:1 from card 1 to card 4
  useEffect(() => {
    const updateWidth = () => {
      const track = trackRef.current;
      if (!track) return;
      const parent = track.parentElement;
      if (!parent) return;
      const shift = Math.max(0, track.scrollWidth - parent.clientWidth);
      setMaxShift(shift);
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', updateWidth);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Pure 1:1 GPU-accelerated horizontal translation
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxShift]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.25, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      SERVICES.length - 1,
      Math.max(0, Math.round(latest * (SERVICES.length - 1)))
    );
    setActiveIdx(idx);
  });

  return (
    <section
      id="services"
      className="relative bg-[#F5F5F7] text-[#111214] border-t border-black/10"
    >
      {/* Desktop: Sticky Vertical-to-Horizontal Scroll Gallery */}
      <div ref={containerRef} className="hidden lg:block relative h-[300vh]">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          {/* Top Header + Active Channel Indicator */}
          <div className="max-w-7xl mx-auto px-8 w-full mb-10">
            <div className="flex items-end justify-between gap-8">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#D60618]">
                  Services
                </span>
                <h2 className="mt-3 font-display text-4xl xl:text-5xl font-bold text-[#111214] leading-[1.03] tracking-[-0.03em]">
                  Four channels.{' '}
                  <span className="font-serif italic font-normal text-[#D60618]">
                    Built
                  </span>{' '}
                  to convert.
                </h2>
              </div>

              <div className="text-right">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#525866] mb-2.5">
                  {SERVICES[activeIdx].number} / 0{SERVICES.length} —{' '}
                  <span className="text-[#111214]">{SERVICES[activeIdx].name}</span>
                </div>
                <div className="relative w-56 h-[2px] bg-black/10 ml-auto overflow-hidden">
                  <motion.div
                    style={{ scaleX: progressScale, transformOrigin: 'left' }}
                    className="absolute inset-0 bg-[#D60618]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Card Track */}
          <div className="w-full overflow-visible">
            <div className="max-w-7xl mx-auto px-8">
              <motion.div
                ref={trackRef}
                style={{ x }}
                className="flex gap-8 will-change-transform pr-[18vw]"
              >
                {SERVICES.map((service, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <article
                      key={service.id}
                      className={`w-[58vw] max-w-[760px] shrink-0 rounded-2xl p-10 transition-all duration-300 ${
                        isActive
                          ? 'bg-white border border-black/15 shadow-[0_28px_64px_-16px_rgba(17,18,20,0.14)] opacity-100 scale-100'
                          : 'bg-white/70 border border-black/8 opacity-55 scale-[0.97]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-6">
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#D60618]">
                          {service.number} · {service.shortLabel}
                        </span>
                        <span className="px-3 py-1 rounded-sm bg-[#F5F5F7] font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111214]">
                          {service.outcomeMetric.value}
                        </span>
                      </div>

                      <h3 className="font-display text-3xl xl:text-4xl font-bold text-[#111214] tracking-[-0.025em]">
                        {service.name}
                      </h3>

                      <p className="mt-2 font-serif italic text-xl xl:text-2xl text-[#525866]">
                        {service.tagline}
                      </p>

                      <p className="mt-5 text-base text-[#525866] leading-relaxed max-w-2xl">
                        {service.plainExplanation}
                      </p>

                      <div className="mt-8 pt-6 border-t border-black/10 flex items-center justify-between gap-6">
                        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#111214]">
                          {service.includedCapabilities.map((cap) => (
                            <span key={cap}>— {cap}</span>
                          ))}
                        </div>

                        <Link
                          to="/contact-us"
                          className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#111214] hover:text-[#D60618] transition-colors shrink-0"
                        >
                          Launch
                          <ArrowUpRight className="w-4 h-4 text-[#D60618]" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Clean Horizontal Swipe Track */}
      <div className="lg:hidden py-20 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto mb-10 flex items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#D60618]">
              Services
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#111214] leading-[1.05] tracking-[-0.03em]">
              Four channels.{' '}
              <span className="font-serif italic font-normal text-[#D60618]">
                Built
              </span>{' '}
              to convert.
            </h2>
          </div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#525866] shrink-0">
            Swipe →
          </span>
        </div>

        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="w-[86vw] sm:w-[74vw] shrink-0 snap-center rounded-2xl bg-white border border-black/10 p-6 sm:p-8 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D60618]">
                    {service.number} · {service.models.join(' / ')}
                  </span>
                  <span className="px-2.5 py-1 rounded-sm bg-[#F5F5F7] font-mono text-[10px] font-semibold uppercase tracking-wider text-[#111214]">
                    {service.outcomeMetric.value}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#111214]">
                  {service.name}
                </h3>
                <p className="mt-1.5 font-serif italic text-lg text-[#525866]">
                  {service.tagline}
                </p>
                <p className="mt-4 text-sm text-[#525866] leading-relaxed">
                  {service.plainExplanation}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/10 text-xs font-medium text-[#111214]">
                {service.includedCapabilities.join(' · ')}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
