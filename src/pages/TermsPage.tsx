import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function TermsPage() {
  return (
    <section className="pt-28 pb-20 sm:pt-36 sm:pb-28 bg-[#FAFAFA]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#4B5563] hover:text-[#D60618] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>

        <div className="bg-white rounded-3xl p-7 sm:p-10 elevation-card space-y-6">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D60618]">
              Legal
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#111214]">
              Terms &amp; Conditions
            </h1>
            <p className="mt-2 text-xs font-mono text-[#4B5563]">
              Last updated: December 30, 2026 · ADLOBO Media Private Limited
            </p>
          </div>

          <div className="space-y-5 text-sm sm:text-base text-[#4B5563] leading-relaxed">
            <p>
              By accessing this website operated by ADLOBO Media Private Limited, you agree to comply with these Terms &amp; Conditions and all applicable laws and regulations.
            </p>

            <div>
              <h2 className="font-display text-lg font-bold text-[#111214] mb-1.5">
                1. Services &amp; Engagement
              </h2>
              <p>
                ADLOBO provides digital and performance marketing services including Social Media Marketing, Media Buying, Mobile Advertising, Lead Generation, and Affiliate Marketing. Specific campaign deliverables, KPIs, and commercial terms are governed by separate Insertion Orders (IOs) or Master Service Agreements (MSAs).
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#111214] mb-1.5">
                2. Compliance &amp; Traffic Quality
              </h2>
              <p>
                All advertisers and publisher partners must adhere to strict anti-fraud, brand-safety, and regulatory guidelines. Incentivized, bot, or non-compliant traffic is strictly prohibited unless explicitly authorized in writing.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#111214] mb-1.5">
                3. Intellectual Property
              </h2>
              <p>
                All trademarks, logos, brand marks, and website content displayed on this site are the property of ADLOBO Media Private Limited or their respective owners and may not be reproduced without prior written consent.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#111214] mb-1.5">
                4. Contact
              </h2>
              <p>
                For legal or contractual inquiries, reach out to{' '}
                <span className="font-semibold text-[#111214]">growth@adlobomedia.com</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
