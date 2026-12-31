import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const CHANNELS = [
  { id: 'social', label: 'Social Media', sub: 'Creative + Paid Social Media Buying' },
  { id: 'search', label: 'Search Ads', sub: 'High-Intent Capture + LeadGen' },
  { id: 'mobile', label: 'Mobile Ads', sub: 'In-App Growth + MMP Attribution' },
  { id: 'affiliate', label: 'Affiliate', sub: 'Vetted Publishers + S2S CPA' },
];

/**
 * Original mouse-reactive HTML5 Canvas signal field:
 * Four channel streams converge dynamically toward the cursor/conversion focal point.
 */
export function AdloboSignalField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.72, y: 0.5 });
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const width = 560;
    const height = 460;
    canvas.width = width;
    canvas.height = height;

    const particles = Array.from({ length: 72 }, (_, i) => {
      const lane = i % 4;
      return {
        lane,
        progress: (i / 72) + Math.random() * 0.15,
        speed: 0.003 + (i % 5) * 0.0009,
        size: 1.6 + (i % 3) * 1.1,
        offset: (Math.random() - 0.5) * 26,
      };
    });

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const targetX = pointerRef.current.x * width;
      const targetY = pointerRef.current.y * height;

      // Four origin anchors on the left edge
      const origins = [
        { x: 24, y: 75 },
        { x: 24, y: 180 },
        { x: 24, y: 285 },
        { x: 24, y: 390 },
      ];

      // Draw subtle converging bezier guide curves
      origins.forEach((orig, idx) => {
        const isSelected = idx === activeIdx;
        ctx.beginPath();
        ctx.moveTo(orig.x, orig.y);
        ctx.bezierCurveTo(
          width * 0.42,
          orig.y,
          width * 0.52,
          targetY,
          targetX,
          targetY
        );
        ctx.strokeStyle = isSelected
          ? 'rgba(214, 6, 24, 0.55)'
          : 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = isSelected ? 2 : 1;
        ctx.stroke();
      });

      // Animate particles along the bezier curves
      for (const p of particles) {
        const isSelected = p.lane === activeIdx;
        p.progress += p.speed * (isSelected ? 1.65 : 1);
        if (p.progress > 1) p.progress = 0;

        const t = p.progress;
        const orig = origins[p.lane];
        const cp1x = width * 0.42;
        const cp1y = orig.y + p.offset * (1 - t);
        const cp2x = width * 0.52;
        const cp2y = targetY + p.offset * (1 - t);

        const omt = 1 - t;
        const x =
          omt * omt * omt * orig.x +
          3 * omt * omt * t * cp1x +
          3 * omt * t * t * cp2x +
          t * t * t * targetX;
        const y =
          omt * omt * omt * orig.y +
          3 * omt * omt * t * cp1y +
          3 * omt * t * t * cp2y +
          t * t * t * targetY;

        ctx.beginPath();
        ctx.arc(x, y, isSelected ? p.size * 1.35 : p.size, 0, Math.PI * 2);
        ctx.fillStyle = isSelected
          ? '#D60618'
          : 'rgba(255, 255, 255, 0.55)';
        ctx.fill();
      }

      // Focal conversion pulse
      const glow = ctx.createRadialGradient(targetX, targetY, 2, targetX, targetY, 64);
      glow.addColorStop(0, 'rgba(214, 6, 24, 0.65)');
      glow.addColorStop(1, 'rgba(214, 6, 24, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(targetX, targetY, 64, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(targetX, targetY, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();

      animId = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(animId);
  }, [activeIdx]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.min(0.9, Math.max(0.55, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(0.85, Math.max(0.15, (e.clientY - rect.top) / rect.height));
    pointerRef.current = { x: nx, y: ny };
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        pointerRef.current = { x: 0.78, y: 0.5 };
      }}
      className="relative w-full h-[420px] sm:h-[460px] flex items-center"
    >
      {/* Interactive Channel Selector Labels on the Left Edge of the Stream */}
      <div className="relative z-10 flex flex-col justify-between h-[350px] py-2">
        {CHANNELS.map((ch, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={ch.id}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
              className="text-left group focus:outline-none"
            >
              <div
                className={`font-display text-sm sm:text-base font-bold transition-colors ${
                  isActive ? 'text-[#D60618]' : 'text-white/60 group-hover:text-white'
                }`}
              >
                {ch.label}
              </div>
              <motion.div
                initial={false}
                animate={{ opacity: isActive ? 1 : 0.45 }}
                className="text-[11px] font-mono text-white/60"
              >
                {ch.sub}
              </motion.div>
            </button>
          );
        })}
      </div>

      {/* Live Converging Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}
