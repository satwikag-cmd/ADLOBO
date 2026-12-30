import { Link } from 'react-router-dom';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111214] text-white py-14 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white p-1.5 flex items-center justify-center">
              <img src="/favicon.png" alt="ADLOBO" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="font-display font-bold text-lg tracking-tight text-white">
                ADLOBO Media Private Limited
              </div>
              <div className="text-xs text-white/60">
                Performance Marketing · Media Buying · Affiliate & Mobile Growth
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-white/70">
            <a href="/#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="/#partners" className="hover:text-white transition-colors">
              Partners
            </a>
            <a href="/#verticals" className="hover:text-white transition-colors">
              Verticals
            </a>
            <Link to="/contact-us" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {year} ADLOBO Media Private Limited. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
