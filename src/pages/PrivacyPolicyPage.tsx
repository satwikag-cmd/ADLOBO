import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="mt-2 text-xs font-mono text-[#4B5563]">
              Last updated: December 30, 2026 · ADLOBO Media Private Limited
            </p>
          </div>

          <div className="space-y-5 text-sm sm:text-base text-[#4B5563] leading-relaxed">
            <p>
              ADLOBO Media Private Limited (&ldquo;ADLOBO&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) respects your privacy and is committed to protecting personal and business information shared through our website and marketing services.
            </p>

            <div>
              <h2 className="font-display text-lg font-bold text-[#111214] mb-1.5">
                1. Information We Collect
              </h2>
              <p>
                When you submit an inquiry via our Contact Us form, we collect your name, work email address, company or website details, selected service, and message content solely to respond to your request.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#111214] mb-1.5">
                2. How We Use Information
              </h2>
              <p>
                We use collected information to communicate regarding campaign proposals, publisher partnerships, customer support, and compliance with applicable legal obligations. We do not sell your personal contact data to third parties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#111214] mb-1.5">
                3. Campaign Attribution & Cookies
              </h2>
              <p>
                Our performance marketing campaigns utilize industry-standard Mobile Measurement Partners (MMPs) and server-to-server (S2S) postback tracking in compliance with platform policies and applicable data protection regulations.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#111214] mb-1.5">
                4. Contact Us
              </h2>
              <p>
                For privacy-related questions or data deletion requests, please contact{' '}
                <span className="font-semibold text-[#111214]">growth@adlobomedia.com</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
