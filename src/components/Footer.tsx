import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="lg:sticky lg:bottom-0 z-[1] lg:min-h-[88vh] flex flex-col justify-between bg-[#111214] text-white pt-20 pb-4 border-t border-white/10 overflow-hidden">
      {/* Top Structured Navigation & CTA */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#D60618]">
              Performance · Media · E-Commerce
            </span>

            <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed max-w-sm">
              Disciplined media buying, verified lead generation, performance marketing, and e-commerce growth engineered around unit economics.
            </p>

            <div className="mt-7">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#D60618] hover:bg-white text-white hover:text-[#111214] font-display font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Partner With Us
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Disciplines */}
          <div className="md:col-span-2">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#D60618] mb-4">
              Disciplines
            </div>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a href="/#how-we-differ" className="hover:text-white transition-colors">
                  Performance Marketing
                </a>
              </li>
              <li>
                <a href="/#how-we-differ" className="hover:text-white transition-colors">
                  Media Buying
                </a>
              </li>
              <li>
                <a href="/#how-we-differ" className="hover:text-white transition-colors">
                  Lead Generation
                </a>
              </li>
              <li>
                <a href="/#how-we-differ" className="hover:text-white transition-colors">
                  E-commerce
                </a>
              </li>
            </ul>
          </div>

          {/* Channels */}
          <div className="md:col-span-2">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#D60618] mb-4">
              Channels
            </div>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a href="/#services" className="hover:text-white transition-colors">
                  Social Media
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-white transition-colors">
                  Search Ads
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-white transition-colors">
                  Mobile Advertising
                </a>
              </li>
              <li>
                <a href="/#partners" className="hover:text-white transition-colors">
                  Media Partners
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#D60618] mb-4">
              Connect
            </div>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <Link to="/contact-us" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Tagline Strip */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>© {year} Adlobo. All rights reserved.</p>
          <span className="font-mono uppercase tracking-[0.18em] text-white/40">
            Sharp instincts · Measurable demand
          </span>
        </div>
      </div>

      {/* Oversized Centered Dark-Tone Wordmark */}
      <div className="w-full px-4 sm:px-6 mt-10 lg:mt-auto pt-6 select-none">
        <div className="font-display font-bold text-[24vw] sm:text-[23vw] lg:text-[21.5vw] leading-[0.78] tracking-[-0.05em] text-white/[0.06] text-center">
          Adlobo
        </div>
      </div>
    </footer>
  );
}
