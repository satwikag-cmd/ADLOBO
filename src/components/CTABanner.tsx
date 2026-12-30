import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function CTABanner() {
  return (
    <section className="py-20 sm:py-24 bg-[#F8F8F9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#111214] leading-tight">
            Ready to discuss your next campaign?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#525866]">
            Get in touch with ADLOBO Media Private Limited for media buying, search, social, mobile, lead generation, or affiliate partnerships.
          </p>
        </div>

        <Link
          to="/contact-us"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-[#111214] hover:bg-[#D60618] text-white font-medium text-sm transition-colors shrink-0"
        >
          Contact Us
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
