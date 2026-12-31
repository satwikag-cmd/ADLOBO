import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';

interface TrackConfig {
  label: string;
  description: string;
  points: string[];
  cta: string;
  inputs: [string, string, string];
  outputs: [string, string, string];
}

const TRACKS: Record<'brands' | 'partners', TrackConfig> = {
  brands: {
    label: 'For Advertisers & Brands',
    description:
      'Grow your customer base across social, search, mobile, and e-commerce with clear reporting and measurable results.',
    points: [
      'Results-driven campaigns built around real sales and leads',
      'Clear tracking across every channel and customer journey',
      'Brand-safe placements with transparent campaign reporting',
    ],
    cta: 'Partner as an Advertiser',
    inputs: ['Social & Search', 'Media Buying', 'Mobile & E-com'],
    outputs: ['Verified Leads', 'App Installs', 'Direct Sales'],
  },
  partners: {
    label: 'For Publishers & Media Partners',
    description:
      'Connect your traffic with trusted brand campaigns, clear conversion tracking, and dependable payout cycles.',
    points: [
      'Direct brand campaigns across Social, Search, Mobile & E-commerce',
      'Real-time tracking with transparent performance reporting',
      'Dedicated partner support and reliable payouts',
    ],
    cta: 'Join as a Media Partner',
    inputs: ['Search & Social', 'Mobile Traffic', 'Direct Media'],
    outputs: ['Qualified Leads', 'Clear Tracking', 'Reliable Payouts'],
  },
};

function SignalFlowDiagram({
  inputs,
  outputs,
  mode,
}: {
  inputs: [string, string, string];
  outputs: [string, string, string];
  mode: string;
}) {
  const inputY = [78, 165, 252];
  const outputY = [78, 165, 252];

  return (
    <div className="relative rounded-2xl bg-[#16171B] border border-white/10 p-6 sm:p-8 overflow-hidden shadow-2xl">
      {/* Subtle dot-matrix grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 w-full"
        >
          <svg
            viewBox="0 0 540 330"
            className="w-full h-auto select-none overflow-visible"
          >
            {/* Left Input Curves -> Center Hub (270, 165) */}
            {inputY.map((y, idx) => {
              const pathD =
                idx === 1
                  ? `M 145 ${y} L 235 165`
                  : `M 145 ${y} C 205 ${y}, 200 165, 235 165`;
              return (
                <g key={`in-${idx}`}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={idx === 1 ? 'rgba(255,255,255,0.18)' : 'rgba(214,6,24,0.65)'}
                    strokeWidth="1.6"
                  />
                  {/* Animated flowing signal pulse */}
                  <circle r="3" fill={idx === 1 ? '#FFFFFF' : '#D60618'}>
                    <animateMotion
                      dur={`${2.2 + idx * 0.45}s`}
                      repeatCount="indefinite"
                      path={pathD}
                    />
                  </circle>
                  {/* Input Node */}
                  <circle
                    cx="145"
                    cy={y}
                    r="4.5"
                    fill={idx === 1 ? '#D60618' : '#16171B'}
                    stroke={idx === 1 ? '#D60618' : 'rgba(255,255,255,0.5)'}
                    strokeWidth="1.5"
                  />
                  <text
                    x="132"
                    y={y + 4}
                    textAnchor="end"
                    fill="rgba(255,255,255,0.78)"
                    fontSize="12.5"
                    fontFamily="Inter, sans-serif"
                    fontWeight="500"
                  >
                    {inputs[idx]}
                  </text>
                </g>
              );
            })}

            {/* Center Hub -> Right Output Curves */}
            {outputY.map((y, idx) => {
              const pathD =
                idx === 1
                  ? `M 305 165 L 395 ${y}`
                  : `M 305 165 C 340 165, 335 ${y}, 395 ${y}`;
              return (
                <g key={`out-${idx}`}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={idx === 1 ? 'rgba(255,255,255,0.18)' : 'rgba(214,6,24,0.65)'}
                    strokeWidth="1.6"
                  />
                  {/* Animated flowing signal pulse */}
                  <circle r="3" fill={idx === 0 ? '#FFFFFF' : '#D60618'}>
                    <animateMotion
                      dur={`${2.4 + idx * 0.4}s`}
                      repeatCount="indefinite"
                      path={pathD}
                    />
                  </circle>
                  {/* Output Node */}
                  <circle
                    cx="395"
                    cy={y}
                    r="4.5"
                    fill={idx === 1 ? '#D60618' : '#16171B'}
                    stroke={idx === 1 ? '#D60618' : 'rgba(255,255,255,0.5)'}
                    strokeWidth="1.5"
                  />
                  <text
                    x="408"
                    y={y + 4}
                    textAnchor="start"
                    fill="rgba(255,255,255,0.78)"
                    fontSize="12.5"
                    fontFamily="Inter, sans-serif"
                    fontWeight="500"
                  >
                    {outputs[idx]}
                  </text>
                </g>
              );
            })}

            {/* Central Adlobo Hub */}
            <circle
              cx="270"
              cy="165"
              r="34"
              fill="none"
              stroke="rgba(214,6,24,0.35)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <circle
              cx="270"
              cy="165"
              r="24"
              fill="#FFFFFF"
              stroke="#D60618"
              strokeWidth="2.5"
            />
            {/* Minimal Geometric Wolf Mark inside Hub */}
            <g transform="translate(270, 165)">
              <polygon points="0,-12 -9,-2 -5,11 0,7 5,11 9,-2" fill="#D60618" />
              <polygon points="-9,-2 -11,-11 -3,-5" fill="#111214" />
              <polygon points="9,-2 11,-11 3,-5" fill="#111214" />
              <polygon points="0,-4 -3,3 0,7 3,3" fill="#FFFFFF" />
            </g>
          </svg>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function GrowthArchitecture() {
  const [mode, setMode] = useState<'brands' | 'partners'>('brands');
  const active = TRACKS[mode];

  return (
    <section
      id="partners"
      className="lg:sticky lg:top-0 z-[1] min-h-screen flex items-center relative py-24 sm:py-32 bg-[#111214] text-white overflow-hidden"
    >
      {/* Subtle crimson ambient glow top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(214,6,24,0.55) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Headline, Switcher, Description & Points */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[1.05] tracking-[-0.03em] text-white">
              Built for both sides of performance.
            </h2>

            {/* Track Switcher */}
            <div className="mt-8 inline-flex p-1 rounded-lg bg-white/[0.06] border border-white/10">
              {(['brands', 'partners'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMode(key)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none ${
                    mode === key
                      ? 'bg-white text-[#111214] shadow-sm'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {TRACKS[key].label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <p className="mt-7 text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
                  {active.description}
                </p>

                <ul className="mt-7 space-y-3.5 text-sm sm:text-base text-white/85">
                  {active.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#D60618] mt-1 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9">
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-[#D60618] text-[#111214] hover:text-white text-sm font-display font-bold transition-colors duration-200"
                  >
                    {active.cta}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Animated Signal-Flow Diagram */}
          <div className="lg:col-span-6">
            <SignalFlowDiagram
              inputs={active.inputs}
              outputs={active.outputs}
              mode={mode}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
