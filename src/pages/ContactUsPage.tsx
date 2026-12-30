import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { SERVICES } from '../data/services';

export function ContactUsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(SERVICES[0].name);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="pt-28 pb-20 sm:pt-36 sm:pb-28 bg-[#FAFAFA] min-h-[calc(100vh-160px)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#4B5563] hover:text-[#D60618] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>

        <div className="grid md:grid-cols-12 gap-10 items-start">
          {/* Left: Clean Contact Details */}
          <div className="md:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D60618]">
              Contact Us
            </span>
            <h1 className="mt-2.5 text-3xl sm:text-4xl font-bold text-[#111214]">
              Get in touch.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Have a question or want to discuss a campaign with{' '}
              <span className="font-semibold text-[#111214]">ADLOBO Media Private Limited</span>?
              Send us a message and our team will get back to you shortly.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-black/[0.08] text-[#D60618] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#4B5563]">Email</div>
                  <div className="text-sm font-semibold text-[#111214]">
                    growth@adlobomedia.com
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-black/[0.08] text-[#111214] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#4B5563]">Office</div>
                  <div className="text-sm font-semibold text-[#111214]">
                    ADLOBO Media Private Limited · India
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Standard Clean Form */}
          <div className="md:col-span-7 bg-white rounded-xl p-6 sm:p-8 elevation-card">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#111214]">
                  Message Sent
                </h2>
                <p className="mt-2 text-sm text-[#4B5563] max-w-sm mx-auto">
                  Thank you, <span className="font-semibold text-[#111214]">{name}</span>. We&apos;ll reply to{' '}
                  <span className="font-medium text-[#111214]">{email}</span> soon.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setCompany('');
                    setMessage('');
                  }}
                  className="mt-6 px-5 py-2.5 rounded-full border border-black/10 text-xs font-semibold text-[#111214] hover:bg-gray-50 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#111214] mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-black/[0.08] text-sm text-[#111214] focus:outline-none focus:border-[#D60618] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111214] mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-black/[0.08] text-sm text-[#111214] focus:outline-none focus:border-[#D60618] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#111214] mb-1.5">
                      Company / Website
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-black/[0.08] text-sm text-[#111214] focus:outline-none focus:border-[#D60618] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111214] mb-1.5">
                      Service
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-black/[0.08] text-sm text-[#111214] focus:outline-none focus:border-[#D60618] focus:bg-white transition-colors"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111214] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-black/[0.08] text-sm text-[#111214] focus:outline-none focus:border-[#D60618] focus:bg-white transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D60618] hover:bg-[#B00413] text-white font-semibold text-sm transition-colors"
                >
                  Send Message
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
