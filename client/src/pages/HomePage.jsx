import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Mail,
  MapPin,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { api } from '../api/client';
import BlogCard from '../components/blog/BlogCard';
import Loader from '../components/common/Loader';
import Reveal from '../components/common/Reveal';
import SeoHead from '../components/common/SeoHead';
import {
  ARASTU_LEGAL_SERVICES,
  FIRM_METHODOLOGY,
  INTERNSHIP_PROGRAM,
  PRACTICE_AREAS,
  SEO_KEYWORDS,
  SITE_CONFIG,
} from '../data/siteConfig';

export default function HomePage() {
  const [latestBlogs, setLatestBlogs] = useState([]);
  const [loadingBlogs, setLoadingBlogs] = useState(true);

  useEffect(() => {
    let active = true;
    async function fetchLatest() {
      try {
        const { data } = await api.get('/blogs', { params: { limit: 3 } });
        if (active) setLatestBlogs(data.blogs || []);
      } catch {
        if (active) setLatestBlogs([]);
      } finally {
        if (active) setLoadingBlogs(false);
      }
    }
    fetchLatest();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <SeoHead
        description="Arastu Law is a boutique law firm at Patiala House Courts, New Delhi advising businesses, startups, and individuals across corporate law, IBC insolvency, IPR, arbitration, litigation, and regulatory compliances."
        keywords={SEO_KEYWORDS.home}
        canonicalPath="/"
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'LegalService',
              name: SITE_CONFIG.legalName,
              url: typeof window !== 'undefined' ? `${window.location.origin}/` : 'https://arastulaw.com/',
              logo: typeof window !== 'undefined' ? `${window.location.origin}/arastu-logo.jpg` : 'https://arastulaw.com/arastu-logo.jpg',
              description:
                'Boutique law firm at Patiala House Courts, New Delhi specializing in corporate law, IBC insolvency, intellectual property rights (IPR), arbitration, litigation, and regulatory compliance.',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Chamber 87, Patiala House Courts, India Gate',
                addressLocality: 'New Delhi',
                addressRegion: 'Delhi',
                postalCode: '110001',
                addressCountry: 'IN',
              },
              email: SITE_CONFIG.email,
              openingHours: 'Mo-Sa 10:00-18:00',
              areaServed: 'India',
              serviceType: [
                'Legal Consulting',
                'Civil and Commercial Litigation',
                'Arbitration & Mediation',
                'Regulatory Compliance',
                'Corporate & Insolvency (IBC)',
                'Intellectual Property Rights (IPR)',
              ],
              sameAs: [
                SITE_CONFIG.social.facebook,
                SITE_CONFIG.social.twitter,
                SITE_CONFIG.social.instagram,
                SITE_CONFIG.social.linkedin,
              ],
            },
            {
              '@type': 'WebSite',
              name: SITE_CONFIG.firmName,
              url: typeof window !== 'undefined' ? `${window.location.origin}/` : 'https://arastulaw.com/',
              potentialAction: {
                '@type': 'SearchAction',
                target: `${typeof window !== 'undefined' ? window.location.origin : 'https://arastulaw.com'}/blog?q={search_term_string}`,
                'query-input': 'required name=search_term_string',
              },
            },
          ],
        }}
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white via-[#FCFBF8] to-[#FAF9F6] border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 animate-fade-up">
              <h1 className="font-serif-brand text-[32px] sm:text-5xl lg:text-[58px] font-semibold text-[#1B2B48] leading-[1.12]">
                Practical Legal Counsel Built on Clarity, Strategy &amp; Research.
              </h1>
              <p className="mt-4 sm:mt-6 text-[15px] sm:text-lg text-[#5A6577] leading-relaxed max-w-2xl prose-mobile-justify">
                <strong>{SITE_CONFIG.firmName}</strong> is a boutique law firm based in New
                Delhi advising businesses, founders, and individuals across corporate
                restructuring (IBC), intellectual property (IPR), arbitration, litigation, and
                regulatory compliances.
              </p>
              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B2B48] px-4 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-sm font-medium text-white hover:bg-[#121E33] hover:-translate-y-0.5 transition-all"
                >
                  <Mail className="h-4 w-4" />
                  Get in Touch
                </Link>
                <Link
                  to="/blog"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-sm font-medium text-[#1B2B48] hover:border-[#1B2B48] hover:-translate-y-0.5 transition-all"
                >
                  <BookOpen className="h-4 w-4" />
                  Read Legal Insights
                </Link>
                <Link
                  to="/internship"
                  className="group inline-flex items-center justify-center sm:justify-start gap-1.5 px-2 py-2 text-[13px] sm:text-sm font-medium text-[#9A7B4F] hover:text-[#1B2B48] transition-colors"
                >
                  Internship Programme
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-5 animate-fade-up" style={{ animationDelay: '120ms' }}>
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">
                  Arastu Legal Services
                </p>
                <h2 className="font-serif-brand text-[23px] sm:text-3xl font-semibold text-[#1B2B48] mt-1">
                  Four Integrated Pillars
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {ARASTU_LEGAL_SERVICES.map((service) => (
                    <li
                      key={service.title}
                      className="flex items-start gap-3 rounded-lg bg-[#FAF9F6] border border-[#E2E8F0]/80 px-4 py-3"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#9A7B4F] mt-1 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-[#1B2B48]">{service.title}</p>
                        <p className="text-xs text-[#5A6577] mt-0.5 line-clamp-1">
                          {service.deliverables.join(' · ')}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between text-xs text-[#64748B]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#9A7B4F]" />
                    {SITE_CONFIG.locationShort}
                  </span>
                  <Link
                    to="/about"
                    className="font-medium text-[#1B2B48] hover:text-[#9A7B4F] inline-flex items-center gap-1"
                  >
                    Learn About Us <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-white border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                Icon: Scale,
                title: 'Boutique Precision',
                body: 'Focused representation where every matter receives direct partner-led attention and thoughtful legal strategy.',
              },
              {
                Icon: Briefcase,
                title: 'Business-Ready Advisory',
                body: 'Clear guidance across IBC insolvency, commercial contracts, IP protection, and statutory compliance.',
              },
              {
                Icon: ShieldCheck,
                title: 'Research-First Culture',
                body: 'Grounded in current Supreme Court, High Court, and NCLT/NCLAT jurisprudence for reliable execution.',
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 80}>
                <div className="h-full flex items-start gap-4 rounded-xl bg-[#FAF9F6] border border-[#E2E8F0] p-6 hover:border-[#CBD5E1] transition-colors">
                  <item.Icon className="h-6 w-6 text-[#9A7B4F] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-serif-brand text-xl font-semibold text-[#1B2B48]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-[13.5px] sm:text-sm text-[#5A6577] leading-relaxed prose-mobile-justify">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section id="practice-areas" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7B4F]">
                What We Do
              </p>
              <h2 className="font-serif-brand text-[28px] sm:text-4xl font-semibold text-[#1B2B48] mt-1">
                Practice Areas &amp; Services
              </h2>
            </div>
            <Link
              to="/about"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#1B2B48] hover:text-[#9A7B4F] transition-colors"
            >
              About Our Firm
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRACTICE_AREAS.map((area, idx) => (
            <Reveal key={area.title} delay={idx * 60}>
              <div className="h-full rounded-xl bg-white border border-[#E2E8F0] border-t-2 border-t-transparent hover:border-t-[#9A7B4F] p-6 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-[#CBD5E1] transition-all duration-300 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-brand text-[22px] sm:text-2xl font-semibold text-[#1B2B48]">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] sm:text-sm text-[#5A6577] leading-relaxed prose-mobile-justify">
                    {area.summary}
                  </p>
                </div>
                {area.highlights && (
                  <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex flex-wrap gap-1.5">
                    {area.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#FAF9F6] border border-[#E2E8F0] px-2.5 py-0.5 text-[11px] font-medium text-[#5A6577]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-white border-t border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7B4F]">
                Client Approach
              </p>
              <h2 className="font-serif-brand text-[28px] sm:text-4xl font-semibold text-[#1B2B48] mt-1">
                How We Work With You
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FIRM_METHODOLOGY.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 80}>
                <div className="h-full rounded-xl bg-[#FAF9F6] border border-[#E2E8F0] p-7">
                  <span className="font-serif-brand text-3xl font-semibold text-[#9A7B4F]">
                    {item.step}
                  </span>
                  <h3 className="font-serif-brand text-[22px] sm:text-2xl font-semibold text-[#1B2B48] mt-2">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] sm:text-sm text-[#5A6577] leading-relaxed prose-mobile-justify">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Dynamic Blog Insights */}
      <section className="bg-white border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7B4F]">
                  Knowledge &amp; Commentary
                </p>
                <h2 className="font-serif-brand text-[28px] sm:text-4xl font-semibold text-[#1B2B48] mt-1">
                  Latest Legal Insights
                </h2>
              </div>
              <Link
                to="/blog"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#1B2B48] hover:text-[#9A7B4F] transition-colors"
              >
                View All Articles
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {loadingBlogs ? (
            <Loader label="Loading latest insights..." />
          ) : latestBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestBlogs.map((blog, idx) => (
                <Reveal key={blog._id} delay={idx * 70}>
                  <BlogCard blog={blog} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-[#FAF9F6] border border-dashed border-[#CBD5E1] p-10 text-center">
              <BookOpen className="h-8 w-8 text-[#9A7B4F] mx-auto mb-3" />
              <h3 className="font-serif-brand text-2xl font-semibold text-[#1B2B48]">
                Legal Publications Coming Soon
              </h3>
              <p className="mt-2 text-sm text-[#5A6577] max-w-md mx-auto">
                Our team regularly compiles legal notes on IBC, intellectual property,
                arbitration, and regulatory updates. Check back soon or reach out for
                general inquiries.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1B2B48] px-4 sm:px-5 py-2 sm:py-2.5 text-[13px] sm:text-sm font-medium text-white hover:bg-[#121E33] transition-colors"
              >
                Contact Our Desk
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Internship & Contact Callout */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full rounded-xl bg-white border border-[#E2E8F0] p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F6] border border-[#E2E8F0] px-3 py-1 text-xs font-medium text-[#9A7B4F] mb-4">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Rolling Applications Open
                </div>
                <h2 className="font-serif-brand text-[25px] sm:text-3xl font-semibold text-[#1B2B48]">
                  {INTERNSHIP_PROGRAM.headline}
                </h2>
                <p className="mt-3 text-[13.5px] sm:text-sm text-[#5A6577] leading-relaxed prose-mobile-justify">
                  {INTERNSHIP_PROGRAM.subheadline} Work remotely for 1–3 months and earn a
                  Certificate of Excellence &amp; Recommendation Letter.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  to="/internship"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1B2B48] px-4 sm:px-5 py-2 sm:py-2.5 text-[13px] sm:text-sm font-medium text-white hover:bg-[#121E33] transition-colors"
                >
                  View Programme Details <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={INTERNSHIP_PROGRAM.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] px-4 sm:px-5 py-2 sm:py-2.5 text-[13px] sm:text-sm font-medium text-[#1B2B48] hover:border-[#1B2B48] transition-colors"
                >
                  Apply via Google Form
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-xl bg-white border border-[#E2E8F0] p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F6] border border-[#E2E8F0] px-3 py-1 text-xs font-medium text-[#9A7B4F] mb-4">
                  <Mail className="h-3.5 w-3.5" />
                  Connect With Us
                </div>
                <h2 className="font-serif-brand text-[25px] sm:text-3xl font-semibold text-[#1B2B48]">
                  Have a Legal Inquiry?
                </h2>
                <p className="mt-3 text-[13.5px] sm:text-sm text-[#5A6577] leading-relaxed prose-mobile-justify">
                  Reach out to our New Delhi desk for queries related to corporate compliance,
                  IBC, intellectual property, or commercial dispute resolution.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1B2B48] px-4 sm:px-5 py-2 sm:py-2.5 text-[13px] sm:text-sm font-medium text-white hover:bg-[#121E33] transition-colors"
                >
                  Go to Contact Page <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
