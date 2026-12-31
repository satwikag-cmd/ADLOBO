import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Magnetic } from './MotionPrimitives';

/**
 * Smooth 60fps cursor-reactive typography:
 * Each letter smoothly lifts, scales, and shifts color based on cursor proximity,
 * creating a tactile wave across the headline with zero React re-renders.
 */
function CursorReactiveLine({
  text,
  className = '',
  highlightWord,
  baseColor = '#525866',
  activeColor = '#D60618',
}: {
  text: string;
  className?: string;
  highlightWord?: string;
  baseColor?: string;
  activeColor?: string;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const state = charRefs.current.map(() => ({ y: 0, scale: 1 }));
    let animId = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    const radius = 110;

    const tick = () => {
      charRefs.current.forEach((el, idx) => {
        if (!el) return;
        let targetY = 0;
        let targetScale = 1;
        let influence = 0;

        if (pointerRef.current.active) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(pointerRef.current.x - cx, pointerRef.current.y - cy);

          if (dist < radius) {
            influence = Math.cos(((dist / radius) * Math.PI) / 2);
            targetY = -9 * influence;
            targetScale = 1 + 0.14 * influence;
          }
        }

        state[idx].y += (targetY - state[idx].y) * 0.18;
        state[idx].scale += (targetScale - state[idx].scale) * 0.18;

        el.style.transform = `translate3d(0, ${state[idx].y.toFixed(2)}px, 0) scale(${state[idx].scale.toFixed(3)})`;

        const isHighlighted = el.dataset.highlight === 'true';
        if (!isHighlighted) {
          el.style.color = influence > 0.35 ? activeColor : baseColor;
        }
      });

      animId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [activeColor, baseColor]);

  const tokens = text.split(' ');
  let charIndex = 0;

  return (
    <span ref={containerRef} className={className}>
      {tokens.map((word, wIdx) => {
        const isHighlight = highlightWord && word.toLowerCase() === highlightWord.toLowerCase();
        return (
          <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
            {word.split('').map((char) => {
              const idx = charIndex++;
              return (
                <span
                  key={idx}
                  ref={(el) => {
                    charRefs.current[idx] = el;
                  }}
                  data-highlight={isHighlight ? 'true' : 'false'}
                  style={{
                    color: isHighlight ? '#D60618' : baseColor,
                    transition: 'color 140ms ease-out',
                  }}
                  className="inline-block will-change-transform"
                >
                  {char}
                </span>
              );
            })}
            {wIdx < tokens.length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Light-mode Centered Editorial Hero with subtle full-bleed architectural background.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center pt-28 sm:pt-32 pb-16 sm:pb-20 bg-white text-[#111214] overflow-hidden"
    >
      {/* Subtle Full-Bleed Architectural Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Soft faint architectural grid */}
        <div
          className="absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(17,18,20,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,18,20,0.035) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        {/* Full-bleed transparent rising growth architecture across the background */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-end justify-center opacity-[0.08]"
        >
          <svg
            viewBox="0 0 1440 760"
            preserveAspectRatio="xMidYMax slice"
            className="w-full h-full"
          >
            {/* Full-width rising architectural pillars spanning edge to edge */}
            <rect x="60" y="540" width="140" height="240" rx="10" fill="#94A3B8" />
            <rect x="250" y="460" width="140" height="320" rx="10" fill="#111214" />
            <rect x="440" y="380" width="140" height="400" rx="10" fill="#94A3B8" />
            <rect x="630" y="290" width="140" height="490" rx="10" fill="#111214" />
            <rect x="820" y="210" width="140" height="570" rx="10" fill="#94A3B8" />
            <rect x="1010" y="130" width="140" height="650" rx="10" fill="#111214" />
            <rect x="1200" y="60" width="160" height="720" rx="10" fill="#94A3B8" />
            <rect x="1332" y="60" width="28" height="720" rx="6" fill="#D60618" />

            {/* Full-width sweeping upward crimson growth curve */}
            <path
              d="M 40 600 Q 720 520 1340 110"
              fill="none"
              stroke="#D60618"
              strokeWidth="12"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* Soft radial white vignette keeping center headline ultra-crisp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 50% 48%, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.3) 65%, rgba(255,255,255,0) 100%)',
          }}
        />
      </div>

      {/* Centered Editorial Stage */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 w-full flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center text-center"
        >
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[60px] xl:text-[68px] font-bold uppercase leading-[1.02] tracking-[-0.03em] cursor-default">
            <CursorReactiveLine
              text="BUILT FOR BRANDS"
              baseColor="#525866"
              activeColor="#111214"
              className="block"
            />
            <CursorReactiveLine
              text="that measure every dollar."
              highlightWord="every"
              baseColor="#111214"
              activeColor="#D60618"
              className="block mt-2 font-serif italic font-normal lowercase text-4xl sm:text-5xl lg:text-[62px] xl:text-[72px] tracking-[-0.02em]"
            />
          </h1>

          <p className="mt-7 text-base sm:text-xl text-[#525866] leading-relaxed max-w-2xl">
            Adlobo works with growing brands to deliver results-driven media buying, lead generation, performance marketing, and e-commerce campaigns across digital channels.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm bg-[#D60618] hover:bg-[#111214] text-white font-display font-bold text-sm sm:text-base transition-colors duration-200"
              >
                Partner With Us
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Magnetic>

            <a
              href="#how-we-differ"
              className="inline-flex items-center gap-1.5 px-5 py-3.5 text-sm sm:text-base font-display font-semibold text-[#111214] hover:text-[#D60618] transition-colors"
            >
              How We Differ
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
