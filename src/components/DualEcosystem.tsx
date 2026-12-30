import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { VERTICALS } from '../data/services';

export function DualEcosystem() {
  const [audience, setAudience] = useState<'advertisers' | 'publishers'>('advertisers');

  const isAdvertiser = audience === 'advertisers';

  return (
    <>
      {/* Perion-inspired Dark Architectural Signal & Partnership Band */}
      <section id="partners" className="py-24 sm:py-28 bg-[#111214] text-white relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full opacity-15 blur-3xl"
          style={{ background: '#D60618' }}
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Audience Switcher & Clear Narrative */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl sm:text-5xl font-bold text-white leading-[1.1] tracking-[-0.03em]">
                Built for both sides of performance.
              </h2>

              {/* Clean 2-Tab Toggle */}
              <div className="mt-8 inline-flex p-1 rounded-md bg-white/10">
                <button
                  type="button"
                  onClick={() => setAudience('advertisers')}
                  className={`px-5 py-2.5 rounded text-xs sm:text-sm font-medium transition-colors focus:outline-none ${
                    isAdvertiser
                      ? 'bg-white text-[#111214]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  For Advertisers &amp; Brands
                </button>
                <button
                  type="button"
                  onClick={() => setAudience('publishers')}
                  className={`px-5 py-2.5 rounded text-xs sm:text-sm font-medium transition-colors focus:outline-none ${
                    !isAdvertiser
                      ? 'bg-white text-[#111214]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  For Publishers &amp; Affiliates
                </button>
              </div>

              <div className="mt-7">
                <p className="text-base sm:text-lg text-white/80 leading-relaxed">
                  {isAdvertiser
                    ? 'Scale customer acquisition across social, search, mobile, and curated affiliate networks with full attribution transparency and zero wasted spend.'
                    : 'Monetize global web, mobile, and social traffic with direct advertiser offers, clean S2S postback tracking, and reliable payout cycles.'}
                </p>

                <ul className="mt-6 space-y-3">
                  {(isAdvertiser
                    ? [
                        'Outcome-driven pricing across CPA, CPL, CPI, and ROAS',
                        'MMP & S2S attribution integration (AppsFlyer, Adjust, Branch)',
                        'Strict brand-safety and real-time anti-fraud filtering',
                      ]
                    : [
                        'Direct offers across FinTech, E-Commerce, Apps & SaaS',
                        'Real-time conversion tracking with dedicated account support',
                        'Predictable, on-time payouts with competitive caps',
                      ]
                  ).map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-white/85">
                      <Check className="w-4 h-4 text-[#D60618] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white hover:bg-[#D60618] text-[#111214] hover:text-white font-medium text-sm transition-colors"
                  >
                    {isAdvertiser ? 'Partner as an Advertiser' : 'Join Publisher Network'}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Crisp SVG Bezier Signal-Routing Graphic */}
            <div className="lg:col-span-6">
              <div className="relative py-4">
                <svg
                  viewBox="0 0 560 320"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto"
                >
                  {/* Subtle Halftone Grid */}
                  <defs>
                    <pattern id="dotPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.08)" />
                    </pattern>
                    <linearGradient id="crimsonLine" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
                      <stop offset="50%" stopColor="#D60618" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0.18)" />
                    </linearGradient>
                  </defs>

                  <rect width="560" height="320" rx="10" fill="rgba(255,255,255,0.02)" />
                  <rect width="560" height="320" rx="10" fill="url(#dotPattern)" />

                  {/* Left Bezier Curves: Channels -> Core */}
                  <path
                    d="M 145 70 C 215 70, 210 160, 250 160"
                    stroke="url(#crimsonLine)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 145 160 L 250 160"
                    stroke="url(#crimsonLine)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 145 250 C 215 250, 210 160, 250 160"
                    stroke="url(#crimsonLine)"
                    strokeWidth="1.5"
                  />

                  {/* Right Bezier Curves: Core -> Outcomes */}
                  <path
                    d="M 310 160 C 350 160, 345 70, 415 70"
                    stroke="url(#crimsonLine)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 310 160 L 415 160"
                    stroke="url(#crimsonLine)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 310 160 C 350 160, 345 250, 415 250"
                    stroke="url(#crimsonLine)"
                    strokeWidth="1.5"
                  />

                  {/* Animated Signal Pulses */}
                  <circle r="3" fill="#D60618">
                    <animateMotion dur="2.8s" repeatCount="indefinite" path="M 145 70 C 215 70, 210 160, 250 160" />
                  </circle>
                  <circle r="3" fill="#FFFFFF">
                    <animateMotion dur="2.4s" repeatCount="indefinite" path="M 145 160 L 250 160" />
                  </circle>
                  <circle r="3" fill="#D60618">
                    <animateMotion dur="3.1s" repeatCount="indefinite" path="M 145 250 C 215 250, 210 160, 250 160" />
                  </circle>

                  <circle r="3" fill="#FFFFFF">
                    <animateMotion dur="2.6s" repeatCount="indefinite" path="M 310 160 C 350 160, 345 70, 415 70" />
                  </circle>
                  <circle r="3" fill="#D60618">
                    <animateMotion dur="2.2s" repeatCount="indefinite" path="M 310 160 L 415 160" />
                  </circle>
                  <circle r="3" fill="#FFFFFF">
                    <animateMotion dur="2.9s" repeatCount="indefinite" path="M 310 160 C 350 160, 345 250, 415 250" />
                  </circle>

                  {/* Left Channel Labels */}
                  <g transform="translate(24, 52)">
                    <circle cx="121" cy="18" r="4" fill="#111214" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                    <text x="110" y="22" textAnchor="end" fill="rgba(255,255,255,0.85)" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="500">
                      Social &amp; Search
                    </text>
                  </g>
                  <g transform="translate(24, 142)">
                    <circle cx="121" cy="18" r="4" fill="#111214" stroke="#D60618" strokeWidth="1.5" />
                    <text x="110" y="22" textAnchor="end" fill="rgba(255,255,255,0.85)" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="500">
                      Media Buying
                    </text>
                  </g>
                  <g transform="translate(24, 232)">
                    <circle cx="121" cy="18" r="4" fill="#111214" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                    <text x="110" y="22" textAnchor="end" fill="rgba(255,255,255,0.85)" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="500">
                      Affiliates &amp; App
                    </text>
                  </g>

                  {/* Center Hub Circle */}
                  <circle cx="280" cy="160" r="34" fill="#1A1B1E" stroke="rgba(214,6,24,0.55)" strokeWidth="1.5" />
                  <circle cx="280" cy="160" r="44" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Right Outcome Labels */}
                  <g transform="translate(415, 52)">
                    <circle cx="0" cy="18" r="4" fill="#111214" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                    <text x="14" y="22" fill="rgba(255,255,255,0.9)" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="500">
                      Verified Leads
                    </text>
                  </g>
                  <g transform="translate(415, 142)">
                    <circle cx="0" cy="18" r="4" fill="#111214" stroke="#D60618" strokeWidth="1.5" />
                    <text x="14" y="22" fill="rgba(255,255,255,0.9)" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="500">
                      App Installs
                    </text>
                  </g>
                  <g transform="translate(415, 232)">
                    <circle cx="0" cy="18" r="4" fill="#111214" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                    <text x="14" y="22" fill="rgba(255,255,255,0.9)" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="500">
                      Direct Sales
                    </text>
                  </g>
                </svg>

                {/* Crisp Wolf Mark centered inside the SVG hub */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="w-9 h-9 rounded-full bg-white p-1.5 flex items-center justify-center shadow-md">
                    <img src="/favicon.png" alt="ADLOBO" className="w-full h-full object-contain" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Borderless Verticals Section */}
      <section id="verticals" className="py-20 sm:py-24 bg-white border-b border-[#ECEEF1]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#111214]">
              Industries we scale
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#525866]">
              Dedicated acquisition strategies tailored to high-growth verticals.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {VERTICALS.map((v) => (
              <div key={v.title} className="border-t-2 border-[#111214] pt-4">
                <h3 className="font-display font-bold text-base text-[#111214] mb-2">
                  {v.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#525866] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
