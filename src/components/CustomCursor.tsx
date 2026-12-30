import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Snappy spring so the ring stays tightly centered on the pointer
  const ringX = useSpring(mouseX, { stiffness: 750, damping: 38, mass: 0.2 });
  const ringY = useSpring(mouseY, { stiffness: 750, damping: 38, mass: 0.2 });

  // Soft trailing spring for the ambient shadow glow
  const glowX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.6 });
  const glowY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.6 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest('a, button, input, select, textarea'));
      setHoveringInteractive(isInteractive);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Soft ambient crimson-tinted shadow glow */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(214, 6, 24, 0.08) 0%, rgba(17, 18, 20, 0.03) 45%, transparent 70%)',
        }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="absolute top-0 left-0 w-56 h-56 rounded-full blur-xl"
      />

      {/* Crisp trailing cursor halo */}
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
          borderColor: hoveringInteractive ? 'rgba(214, 6, 24, 0.55)' : 'rgba(17, 18, 20, 0.25)',
          backgroundColor: hoveringInteractive ? 'rgba(214, 6, 24, 0.06)' : 'transparent',
        }}
        transition={{ duration: 0.15 }}
        className="absolute top-0 left-0 w-7 h-7 rounded-full border"
      />
    </div>
  );
}
