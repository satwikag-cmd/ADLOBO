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
            // Smooth cosine falloff for an organic wave feel
            influence = Math.cos(((dist / radius) * Math.PI) / 2);
            targetY = -9 * influence;
            targetScale = 1 + 0.14 * influence;
          }
        }

        // Smooth exponential lerp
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

  // Split into words and characters so highlightWord keeps its crimson accent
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
 * Light-mode Editorial Hero:
 * - Left: Single-line, center-aligned editorial headline (#4) where every letter
 *   reacts smoothly to cursor proximity + concise copy + CTA
 * - Right: Crisp, edge-bleeding flat-vector caliper & dollar-target illustration
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 sm:pt-32 pb-16 sm:pb-20 bg-white text-[#111214] overflow-hidden"
    >
      {/* Right-Side Edge-Bleeding Flat-Vector Illustration (No Box, No Border) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="pointer-events-none hidden lg:flex items-end justify-end absolute inset-y-0 right-0 w-[68%] xl:w-[64%] select-none"
      >
        <motion.img
          src="/hero-editorial-vector.jpg"
          alt=""
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full max-w-[1000px] h-auto object-contain mix-blend-multiply -translate-x-[5%] -translate-y-[4%]"
        />
      </motion.div>

      {/* Left-Center Editorial Statement (Single-line headline, centered in left stage) */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full lg:w-[54%] flex flex-col items-center text-center"
        >
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[48px] xl:text-[54px] font-bold uppercase leading-[1.02] tracking-[-0.03em] lg:whitespace-nowrap cursor-default">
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
              className="block mt-2 font-serif italic font-normal lowercase text-4xl sm:text-5xl lg:text-[50px] xl:text-[56px] tracking-[-0.02em] lg:whitespace-nowrap"
            />
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#525866] leading-relaxed max-w-lg">
            Adlobo partners with ambitious brands to scale media buying, lead generation, performance marketing, and e-commerce with measurable unit economics.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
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

        {/* Mobile/Tablet Illustration */}
        <div className="mt-10 lg:hidden flex justify-end">
          <img
            src="/hero-editorial-vector.jpg"
            alt="Precision measurement of brand growth"
            className="w-full max-w-[460px] h-auto object-contain mix-blend-multiply"
          />
        </div>
      </div>
    </section>
  );
}
