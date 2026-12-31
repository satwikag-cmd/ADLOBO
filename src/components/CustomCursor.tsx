import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Instant 1:1 dot + snappy spring outer ring
  const ringX = useSpring(mouseX, { stiffness: 520, damping: 32, mass: 0.25 });
  const ringY = useSpring(mouseY, { stiffness: 520, damping: 32, mass: 0.25 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;
    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"]')
      );
      setHoveringInteractive(isInteractive);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Precision Outer Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hoveringInteractive ? 1.5 : 1,
          borderColor: hoveringInteractive ? '#D60618' : 'rgba(17, 18, 20, 0.55)',
          backgroundColor: hoveringInteractive ? 'rgba(214, 6, 24, 0.08)' : 'transparent',
        }}
        transition={{ duration: 0.14 }}
        className="absolute top-0 left-0 w-7 h-7 rounded-full border-[1.5px]"
      />

      {/* Exact 1:1 Crimson Focal Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hoveringInteractive ? 0.65 : 1,
        }}
        transition={{ duration: 0.1 }}
        className="absolute top-0 left-0 w-2 h-2 rounded-full bg-[#D60618]"
      />
    </div>
  );
}
