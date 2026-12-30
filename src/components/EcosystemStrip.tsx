import { ECOSYSTEM_PARTNERS } from '../data/services';

export function EcosystemStrip() {
  const items = [...ECOSYSTEM_PARTNERS, ...ECOSYSTEM_PARTNERS];

  return (
    <div className="border-y border-black/[0.06] bg-white py-5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-3">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#4B5563] text-center">
          Platforms & Attribution Stack We Operate Across
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {items.map((partner, idx) => (
            <div
              key={`${partner}-${idx}`}
              className="flex items-center gap-2.5 text-sm font-display font-semibold text-[#111214]/70 hover:text-[#D60618] transition-colors px-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#D60618]/60" />
              {partner}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
