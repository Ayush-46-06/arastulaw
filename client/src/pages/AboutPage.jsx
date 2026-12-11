import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, MapPin, Scale } from 'lucide-react';
import Reveal from '../components/common/Reveal';
import SeoHead from '../components/common/SeoHead';
import SocialLinks from '../components/common/SocialLinks';
import {
  ARASTU_LEGAL_SERVICES,
  FIRM_METHODOLOGY,
  PRACTICE_AREAS,
  SEO_KEYWORDS,
  SITE_CONFIG,
} from '../data/siteConfig';

const FIRM_VALUES = [
  'Clear, plain-language legal communication without unnecessary jargon or ambiguity.',
  'Thorough statutory and judicial research tailored to Indian regulatory realities.',
  'Agile boutique structure enabling direct attention and fast turnaround for startups and businesses.',
  'Unwavering adherence to professional ethics and Bar Council of India standards.',
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
      <SeoHead
        title="About Us"
        description="Learn about Arastu Law LLP at Patiala House Courts, New Delhi — offering consulting, litigation, arbitration & mediation, and regulatory compliance services."
        keywords={SEO_KEYWORDS.about}
        canonicalPath="/about"
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'AboutPage',
              name: `About ${SITE_CONFIG.firmName}`,
              description:
                'Boutique law firm in New Delhi offering consulting, litigation, arbitration & mediation, and regulatory compliance.',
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
                  name: 'About Us',
                  item: typeof window !== 'undefined' ? `${window.location.origin}/about` : 'https://arastulaw.com/about',
                },
              ],
            },
          ],
        }}
      />
      {/* Page Intro */}
      <div className="max-w-3xl animate-fade-up">
        <h1 className="font-serif-brand text-[32px] sm:text-4xl lg:text-5xl font-semibold text-[#1B2B48] mt-2 leading-tight">
          A One-Stop Boutique Law Firm Driven by Clarity, Strategy &amp; Diligence.
        </h1>
        <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg text-[#5A6577] leading-relaxed prose-mobile-justify">
          Registered as <strong>{SITE_CONFIG.legalName}</strong> in New Delhi, we partner
          with startups, enterprises, founders, and individuals to provide dependable legal
          consulting, representation in litigation and arbitration, and practical regulatory
          compliance support.
        </p>
      </div>

      {/* Philosophy + Office */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Reveal className="lg:col-span-2">
          <div className="h-full rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-10 shadow-xs">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#9A7B4F] mb-2">
              <Scale className="h-4 w-4" />
              Who We Are
            </div>
            <h2 className="font-serif-brand text-[24px] sm:text-3xl font-semibold text-[#1B2B48]">
              Our Boutique Philosophy
            </h2>
            <p className="mt-3 text-[14px] sm:text-base text-[#5A6577] leading-relaxed prose-mobile-justify">
              Modern legal challenges rarely fit into a single box  a corporate dispute may
              involve regulatory compliance, intellectual property protection, and contractual
              remedies all at once. Our boutique model brings these disciplines together under
              one responsive team, helping you resolve problems early and build on sound legal
              footing.
            </p>
            <ul className="mt-6 space-y-3">
              {FIRM_VALUES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#2C3545]">
                  <CheckCircle2 className="h-4 w-4 text-[#9A7B4F] mt-1 shrink-0" />
                  <span className="prose-mobile-justify">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="h-full rounded-2xl bg-white border border-[#E2E8F0] p-8 flex flex-col justify-between shadow-xs">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">
                Registered Office
              </p>
              <h2 className="font-serif-brand text-2xl font-semibold text-[#1B2B48] mt-1">
                {SITE_CONFIG.locationShort}
              </h2>
              <div className="mt-5 flex items-start gap-2.5 text-sm text-[#5A6577] leading-relaxed">
                <MapPin className="h-4 w-4 text-[#9A7B4F] mt-1 shrink-0" />
                <span>{SITE_CONFIG.address}</span>
              </div>
              <div className="mt-4 flex items-start gap-2.5 text-xs text-[#64748B]">
                <Clock className="h-4 w-4 text-[#9A7B4F] mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.officeHours}</span>
              </div>
              <div className="mt-5 pt-4 border-t border-[#F1F5F9]">
                <SocialLinks size="sm" />
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F1F5F9] space-y-2.5">
              <Link
                to="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B2B48] px-4 py-2 sm:py-2.5 text-[13px] sm:text-sm font-medium text-white hover:bg-[#121E33] transition-colors"
              >
                Contact Our Office <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/internship"
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] px-4 py-2 sm:py-2.5 text-[13px] sm:text-sm font-medium text-[#1B2B48] hover:border-[#1B2B48] transition-colors"
              >
                Explore Internships
              </Link>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Arastu Legal Services (4 Core Pillars) */}
      <div className="mt-16">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7B4F]">
            What We Offer
          </p>
          <h2 className="font-serif-brand text-[28px] sm:text-4xl font-semibold text-[#1B2B48] mt-1 mb-6">
            Arastu Legal Services
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARASTU_LEGAL_SERVICES.map((service, idx) => (
            <Reveal key={service.title} delay={idx * 70}>
              <div className="group h-full rounded-2xl bg-white border border-[#E2E8F0] border-t-2 border-t-transparent hover:border-t-[#9A7B4F] p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-[#CBD5E1] transition-all duration-300">
                <div>
                  <h3 className="font-serif-brand text-[23px] sm:text-3xl font-semibold text-[#1B2B48]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[14px] sm:text-base text-[#5A6577] leading-relaxed prose-mobile-justify">
                    {service.summary}
                  </p>
                  {service.deliverables && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[#FAF9F6] border border-[#E2E8F0] px-3 py-1 text-xs font-medium text-[#2C3545]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="mt-6 pt-4 border-t border-[#F1F5F9]">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-medium text-[#1B2B48] hover:text-[#9A7B4F] transition-colors"
                  >
                    {service.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Methodology Strip */}
      <div className="mt-16 rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-10 shadow-xs">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7B4F]">
            Our Methodology
          </p>
          <h2 className="font-serif-brand text-[26px] sm:text-3xl font-semibold text-[#1B2B48] mt-1 mb-8">
            How We Approach Every Matter
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FIRM_METHODOLOGY.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 80}>
              <div className="h-full rounded-xl bg-[#FAF9F6] border border-[#E2E8F0] p-6">
                <span className="font-serif-brand text-3xl font-semibold text-[#9A7B4F]">
                  {item.step}
                </span>
                <h3 className="font-serif-brand text-2xl font-semibold text-[#1B2B48] mt-2">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#5A6577] leading-relaxed prose-mobile-justify">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Practice Focus */}
      <div className="mt-16">
        <Reveal>
          <h2 className="font-serif-brand text-[28px] sm:text-4xl font-semibold text-[#1B2B48] mb-6">
            Specialized Practice Areas
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRACTICE_AREAS.map((area, idx) => (
            <Reveal key={area.title} delay={idx * 50}>
              <div className="h-full rounded-xl bg-white border border-[#E2E8F0] p-6 hover:shadow-sm hover:border-[#CBD5E1] transition-all">
                <h3 className="font-serif-brand text-xl font-semibold text-[#1B2B48]">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm text-[#5A6577] leading-relaxed prose-mobile-justify">
                  {area.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
