import { motion } from 'framer-motion';

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Adlobo rebuilt our paid social and search structure around contribution margin instead of surface-level clicks. We scaled our acquisition budget cleanly while keeping unit economics intact.',
    name: 'Rohan Mehta',
    role: 'Head of Growth',
    avatar: '/avatar-1.jpg',
  },
  {
    quote:
      'Their lead generation flow plugged straight into our CRM with intent verification. Our sales team stopped chasing cold submissions and started closing real pipeline.',
    name: 'Elena Vance',
    role: 'VP of Marketing',
    avatar: '/avatar-2.jpg',
  },
  {
    quote:
      'Most partners optimize for cheap installs. Adlobo focused on post-install events and clean MMP attribution from day one, turning mobile into our strongest acquisition channel.',
    name: 'Daniel Park',
    role: 'Director of User Acquisition',
    avatar: '/avatar-3.jpg',
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative z-[2] bg-white text-[#111214] py-24 sm:py-28 shadow-[0_-24px_60px_rgba(0,0,0,0.45)] border-t border-black/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#D60618]">
            Client Feedback
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-[#111214] leading-[1.04] tracking-[-0.03em]">
            Trusted by teams that measure{' '}
            <span className="font-serif italic font-normal text-[#D60618]">
              real
            </span>{' '}
            results.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl bg-[#F5F5F7] border border-black/8 p-8 flex flex-col justify-between"
            >
              <p className="text-base text-[#111214] leading-relaxed">
                “{item.quote}”
              </p>

              <footer className="mt-8 pt-5 border-t border-black/10 flex items-center gap-3.5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover border border-black/10 shrink-0"
                />
                <div>
                  <div className="font-display font-bold text-sm text-[#111214]">
                    {item.name}
                  </div>
                  <div className="mt-0.5 text-xs text-[#525866]">
                    {item.role}
                  </div>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
