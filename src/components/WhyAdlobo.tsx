import { motion } from 'framer-motion';

const PILLARS = [
  {
    num: '01',
    title: 'Zero Wasted Spend',
    desc: 'Placements and keywords are pruned daily so budget flows strictly toward converting audiences.',
  },
  {
    num: '02',
    title: 'Clean Attribution',
    desc: 'Every install, lead, and sale is verified through MMP and S2S postback tracking with strict anti-fraud.',
  },
  {
    num: '03',
    title: 'Outcome-First Models',
    desc: 'Flexible CPA, CPL, CPI, and ROAS structures built around your real customer acquisition economics.',
  },
];

export function WhyAdlobo() {
  return (
    <section className="py-16 sm:py-20 bg-[#F8F8F9] border-y border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {PILLARS.map((p, idx) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex items-start gap-4"
            >
              <span className="font-display text-2xl font-bold text-[#D60618] leading-none pt-1">
                {p.num}
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[#111214]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
