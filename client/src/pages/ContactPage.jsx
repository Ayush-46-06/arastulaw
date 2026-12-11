import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Send } from 'lucide-react';
import { api } from '../api/client';
import AlertBanner from '../components/common/AlertBanner';
import Reveal from '../components/common/Reveal';
import SeoHead from '../components/common/SeoHead';
import SocialLinks from '../components/common/SocialLinks';
import { PRACTICE_AREAS, SEO_KEYWORDS, SITE_CONFIG } from '../data/siteConfig';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  practiceArea: 'General Inquiry',
  subject: '',
  message: '',
  website: '',
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const { data } = await api.post('/contact', form);
      setFeedback({
        type: 'success',
        message: data.message,
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
      <SeoHead
        title="Contact Us"
        description="Contact Arastu Law at Chamber 87, Patiala House Courts, India Gate, New Delhi - 110001 (10:00 AM to 6:00 PM by appointment) or email chamber@associatesandrv.in."
        keywords={SEO_KEYWORDS.contact}
        canonicalPath="/contact"
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ContactPage',
              name: `Contact ${SITE_CONFIG.firmName}`,
              mainEntity: {
                '@type': 'LegalService',
                name: SITE_CONFIG.legalName,
                email: SITE_CONFIG.email,
                openingHours: 'Mo-Sa 10:00-18:00',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: 'Chamber 87, Patiala House Courts, India Gate',
                  addressLocality: 'New Delhi',
                  addressRegion: 'Delhi',
                  postalCode: '110001',
                  addressCountry: 'IN',
                },
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: typeof window !== 'undefined' ? `${window.location.origin}/` : 'https://arastulaw.com/',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Contact',
                  item: typeof window !== 'undefined' ? `${window.location.origin}/contact` : 'https://arastulaw.com/contact',
                },
              ],
            },
          ],
        }}
      />
      <div className="max-w-2xl mb-7 sm:mb-12 animate-fade-up">
        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7B4F]">
          Get in Touch
        </p>
        <h1 className="font-serif-brand text-[28px] sm:text-4xl lg:text-5xl font-semibold text-[#1B2B48] mt-1.5 sm:mt-2">
          Contact {SITE_CONFIG.firmName}
        </h1>
        <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-base text-[#5A6577] leading-relaxed prose-mobile-justify">
          Send us a message regarding general inquiries, compliance matters, or scheduling a
          discussion. Messages are delivered directly to our New Delhi desk.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 items-start">
        {/* Office Info (second on mobile, left sidebar on desktop) */}
        <Reveal className="order-2 lg:order-1 lg:col-span-2">
        <div className="space-y-5 sm:space-y-6">
          <div className="rounded-xl bg-white border border-[#E2E8F0] p-5 sm:p-7 space-y-4 sm:space-y-6">
            <h2 className="font-serif-brand text-[22px] sm:text-2xl font-semibold text-[#1B2B48]">
              Office Information
            </h2>

            <div className="flex items-start gap-3 text-[13px] sm:text-sm text-[#5A6577]">
              <MapPin className="h-4 w-4 text-[#9A7B4F] mt-1 shrink-0" />
              <div>
                <p className="font-medium text-[#1B2B48]">Registered Office</p>
                <p className="mt-0.5 leading-relaxed">{SITE_CONFIG.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-[13px] sm:text-sm text-[#5A6577]">
              <Mail className="h-4 w-4 text-[#9A7B4F] mt-1 shrink-0" />
              <div>
                <p className="font-medium text-[#1B2B48]">Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-0.5 block hover:text-[#1B2B48] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-[13px] sm:text-sm text-[#5A6577]">
              <Clock className="h-4 w-4 text-[#9A7B4F] mt-1 shrink-0" />
              <div>
                <p className="font-medium text-[#1B2B48]">Office Hours</p>
                <p className="mt-0.5">{SITE_CONFIG.officeHours}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F1F5F9]">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#9A7B4F] mb-3">
                Follow Arastu Law
              </p>
              <SocialLinks size="sm" />
            </div>
          </div>

          <div className="rounded-xl bg-[#FAF9F6] border border-[#E2E8F0] p-5 sm:p-6 space-y-2.5 sm:space-y-3 text-[12px] sm:text-xs text-[#5A6577] leading-relaxed prose-mobile-justify">
            <p className="font-semibold uppercase tracking-wider text-[#1B2B48]">
              What Happens Next
            </p>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#9A7B4F] shrink-0 mt-0.5" />
              <span>Your message is securely logged and delivered directly to our desk.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#9A7B4F] shrink-0 mt-0.5" />
              <span>Our team reviews the subject and responds during office hours.</span>
            </div>
            <p className="pt-2 border-t border-[#E2E8F0] text-[#64748B]">
              <strong className="text-[#1B2B48]">Professional Notice:</strong> Submitting an
              inquiry through this form does not establish an attorney-client relationship or
              create confidentiality obligations prior to formal engagement.
            </p>
          </div>
        </div>
        </Reveal>

        {/* Contact Form (first on mobile, right column on desktop) */}
        <Reveal delay={80} className="order-1 lg:order-2 lg:col-span-3">
        <div className="rounded-xl bg-white border border-[#E2E8F0] p-5 sm:p-9 shadow-xs">
          <h2 className="font-serif-brand text-[22px] sm:text-3xl font-semibold text-[#1B2B48] mb-4 sm:mb-6">
            Send an Inquiry
          </h2>

          {feedback && (
            <AlertBanner
              type={feedback.type}
              message={feedback.message}
              className="mb-5 sm:mb-6"
            />
          )}

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Hidden anti-spam honeypot field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website-trap">Website</label>
              <input
                id="contact-website-trap"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 sm:py-2.5 text-[13.5px] sm:text-sm text-[#1B2B48] placeholder:text-[#94A3B8] focus:border-[#1B2B48] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 sm:py-2.5 text-[13.5px] sm:text-sm text-[#1B2B48] placeholder:text-[#94A3B8] focus:border-[#1B2B48] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 sm:py-2.5 text-[13.5px] sm:text-sm text-[#1B2B48] placeholder:text-[#94A3B8] focus:border-[#1B2B48] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
                  Related Practice Area
                </label>
                <select
                  name="practiceArea"
                  value={form.practiceArea}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 sm:py-2.5 text-[13.5px] sm:text-sm text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  {PRACTICE_AREAS.map((area) => (
                    <option key={area.title} value={area.title}>
                      {area.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
                Subject *
              </label>
              <input
                type="text"
                name="subject"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Brief subject of your inquiry"
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 sm:py-2.5 text-[13.5px] sm:text-sm text-[#1B2B48] placeholder:text-[#94A3B8] focus:border-[#1B2B48] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
                Message *
              </label>
              <textarea
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Share brief context about your inquiry..."
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 sm:py-2.5 text-[13.5px] sm:text-sm text-[#1B2B48] placeholder:text-[#94A3B8] focus:border-[#1B2B48] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#1B2B48] px-5 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-sm font-medium text-white hover:bg-[#121E33] transition-colors disabled:opacity-60 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              {submitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
            </button>
          </form>
        </div>
        </Reveal>
      </div>
    </div>
  );
}
