import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

/**
 * Live HTML5 Canvas + concentric SVG arc aperture inspired by modern US agency hero stages.
 * Renders continuous crimson & white kinetic light streaks inside a circular mask.
 */
export function CircularMotionAperture() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let t = 0;
    const size = 480;
    canvas.width = size;
    canvas.height = size;
    const cx = size / 2;
    const cy = size / 2;

    const streaks = Array.from({ length: 28 }, (_, i) => ({
      angle: (i / 28) * Math.PI * 2,
      radius: 36 + (i % 7) * 18,
      speed: 0.012 + (i % 5) * 0.005,
      length: 0.4 + (i % 4) * 0.25,
      width: 1.5 + (i % 3) * 1.2,
      isCrimson: i % 3 !== 0,
    }));

    function draw() {
      if (!ctx) return;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
      ctx.fillRect(0, 0, size, size);

      // Central kinetic core glow
      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 175);
      grad.addColorStop(0, 'rgba(214, 6, 24, 0.45)');
      grad.addColorStop(0.55, 'rgba(120, 4, 14, 0.18)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 175, 0, Math.PI * 2);
      ctx.fill();

      // Rotating light streaks
      for (const s of streaks) {
        const a = s.angle + t * s.speed * 60;
        ctx.strokeStyle = s.isCrimson
          ? 'rgba(214, 6, 24, 0.92)'
          : 'rgba(255, 255, 255, 0.78)';
        ctx.lineWidth = s.width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, s.radius + Math.sin(t * 2 + s.angle) * 6, a, a + s.length);
        ctx.stroke();
      }

      if (!paused) {
        t += 0.016;
        animId = requestAnimationFrame(draw);
      }
    }

    draw();
    return () => cancelAnimationFrame(animId);
  }, [paused]);

  return (
    <div className="relative w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] lg:w-[500px] lg:h-[500px] mx-auto">
      {/* Circularly Clipped Kinetic Ring & Motion Aperture */}
      <div className="relative w-full h-full rounded-full overflow-hidden bg-black border border-white/10">
        {/* Two-Tone Split Concentric Ring (Deep Burgundy Left / Vivid Crimson Right) */}
        <svg
          viewBox="0 0 500 500"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <defs>
            <linearGradient id="crimsonSplit" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D60618" />
              <stop offset="100%" stopColor="#7A030D" />
            </linearGradient>
          </defs>

          {/* Left Semicircle Deep Burgundy */}
          <path d="M 250 0 A 250 250 0 0 0 250 500 Z" fill="#2A0307" />
          {/* Right Semicircle Vivid Crimson */}
          <path d="M 250 0 A 250 250 0 0 1 250 500 Z" fill="url(#crimsonSplit)" />

          {/* Concentric Architectural Arcs */}
          {[225, 200, 175, 150].map((r, i) => (
            <circle
              key={r}
              cx="250"
              cy="250"
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth={i % 2 === 0 ? '1.2' : '0.8'}
              strokeDasharray={i === 1 ? '6 8' : undefined}
            />
          ))}
        </svg>

        {/* Inner Live Motion Canvas */}
        <div className="absolute inset-[18%] rounded-full overflow-hidden bg-black shadow-[inset_0_0_40px_rgba(0,0,0,0.9)]">
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
      </div>

      {/* Subtle Pause / Play Control */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play animation' : 'Pause animation'}
        className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-black/80 border border-white/20 text-[10px] font-mono uppercase tracking-widest text-white/80 hover:text-white hover:border-[#D60618] transition-colors"
      >
        {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
        <span>{paused ? 'Play' : 'Pause'}</span>
      </button>
    </div>
  );
}
