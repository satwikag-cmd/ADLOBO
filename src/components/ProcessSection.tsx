import { motion } from 'framer-motion';
import { Compass, Layers, LineChart } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Audit & Attribution Setup',
    desc: 'We align on your unit economics (CAC, CPL, CPI, or ROAS), configure clean MMP or S2S postback tracking, and eliminate blind spots before spending a rupee.',
    icon: Compass,
  },
  {
    step: '02',
    title: 'Multi-Channel Activation',
    desc: 'Creative hooks, programmatic bids, and vetted affiliate partners go live simultaneously—capturing demand across social, search, native, and mobile.',
    icon: Layers,
  },
  {
    step: '03',
    title: 'Prune, Protect & Scale',
    desc: 'Underperforming placements are cut daily. Anti-fraud filters block invalid traffic, and winning cohorts are scaled aggressively with full reporting.',
    icon: LineChart,
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="py-20 sm:py-24 bg-white border-y border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D60618]">
              How We Work
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[#111214]">
              Built for speed, clarity, and accountability.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4B5563] max-w-md">
            No black-box media buying. Every campaign follows a disciplined three-stage loop.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-7 rounded-xl bg-[#FAFAFA] border border-black/[0.06] hover:bg-white hover:elevation-card transition-all duration-200 relative group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-lg bg-white border border-black/[0.07] flex items-center justify-center text-[#D60618] shadow-2xs group-hover:bg-[#D60618] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#4B5563]">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#111214] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
