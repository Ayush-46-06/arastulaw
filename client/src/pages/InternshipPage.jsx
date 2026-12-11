import {
  Award,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  Laptop,
  Mail,
  Users,
} from 'lucide-react';
import Reveal from '../components/common/Reveal';
import SeoHead from '../components/common/SeoHead';
import { INTERNSHIP_PROGRAM, SEO_KEYWORDS } from '../data/siteConfig';

const FACT_ICONS = {
  Eligibility: Users,
  Duration: Clock,
  Mode: Laptop,
  'Application Deadline': Calendar,
};

export default function InternshipPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
      <SeoHead
        title="Online Research Internship Programme"
        description="Apply for the flexible 1–3 month Online Research Internship Programme for law students and graduates across Corporate, IBC, IPR, Arbitration, Constitutional, and Civil laws."
        keywords={SEO_KEYWORDS.internship}
        canonicalPath="/internship"
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: 'Online Research Internship Programme — Arastu Law',
              description:
                'Remote 1–3 month legal research internship programme inviting law students and graduates across India.',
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
                  name: 'Internship',
                  item: typeof window !== 'undefined' ? `${window.location.origin}/internship` : 'https://arastulaw.com/internship',
                },
              ],
            },
          ],
        }}
      />
      {/* Header Banner */}
      <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-12 shadow-xs animate-fade-up">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F6] border border-[#E2E8F0] px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#9A7B4F]">
          Rolling Applications &middot; Online / Remote
        </div>
        <h1 className="font-serif-brand text-[31px] sm:text-4xl lg:text-5xl font-semibold text-[#1B2B48] mt-4 leading-tight">
          {INTERNSHIP_PROGRAM.headline}
        </h1>
        <p className="mt-4 text-[15px] sm:text-lg text-[#5A6577] leading-relaxed max-w-3xl prose-mobile-justify">
          {INTERNSHIP_PROGRAM.subheadline}
        </p>

        <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
          <a
            href={INTERNSHIP_PROGRAM.googleFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B2B48] px-4 sm:px-6 py-2.5 sm:py-3.5 text-[13px] sm:text-sm font-medium text-white hover:bg-[#121E33] hover:-translate-y-0.5 transition-all"
          >
            Apply Now (Google Form)
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href="#how-to-apply"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#FAF9F6] px-4 sm:px-5 py-2.5 sm:py-3.5 text-[13px] sm:text-sm font-medium text-[#1B2B48] hover:border-[#1B2B48] transition-colors"
          >
            View Application Instructions
          </a>
        </div>
      </div>

      {/* Quick Facts At a Glance */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {INTERNSHIP_PROGRAM.facts.map((fact, idx) => {
          const Icon = FACT_ICONS[fact.label] || BookOpen;
          return (
            <Reveal key={fact.label} delay={idx * 60}>
              <div className="h-full rounded-xl bg-white border border-[#E2E8F0] p-5 hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9A7B4F]">
                  <Icon className="h-4 w-4" />
                  <span>{fact.label}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-[#1B2B48] leading-snug">
                  {fact.value}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* About & Topics */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Reveal className="lg:col-span-2">
          <div className="h-full rounded-xl bg-white border border-[#E2E8F0] p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="font-serif-brand text-[25px] sm:text-3xl font-semibold text-[#1B2B48]">
              About the Internship Programme
            </h2>
            {INTERNSHIP_PROGRAM.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[14px] sm:text-base text-[#5A6577] leading-relaxed prose-mobile-justify"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#1B2B48] mb-3">
                Key Research &amp; Writing Areas
              </h3>
              <div className="flex flex-wrap gap-2">
                {INTERNSHIP_PROGRAM.researchTopics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full bg-[#FAF9F6] border border-[#E2E8F0] px-3.5 py-1.5 text-xs font-medium text-[#1B2B48]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Certificate & Benefits */}
        <Reveal delay={100}>
          <div className="h-full rounded-xl bg-white border border-[#E2E8F0] p-8 shadow-xs">
            <div className="flex items-center gap-2.5 text-[#1B2B48] mb-4">
              <Award className="h-5 w-5 text-[#9A7B4F]" />
              <h2 className="font-serif-brand text-2xl font-semibold">
                Certificate &amp; Benefits
              </h2>
            </div>
            <ul className="space-y-4 text-sm text-[#5A6577] leading-relaxed">
              {INTERNSHIP_PROGRAM.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#9A7B4F] shrink-0" />
                  <span className="prose-mobile-justify">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      {/* How to Apply */}
      <Reveal delay={120}>
        <div
          id="how-to-apply"
          className="mt-8 rounded-xl bg-white border border-[#E2E8F0] p-6 sm:p-10 shadow-xs"
        >
          <h2 className="font-serif-brand text-[26px] sm:text-3xl font-semibold text-[#1B2B48]">
            How to Apply
          </h2>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="rounded-xl bg-[#FAF9F6] border border-[#E2E8F0] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7B4F]">
                Recommended Method
              </p>
              <h3 className="font-serif-brand text-2xl font-semibold text-[#1B2B48] mt-1">
                Submit the Online Application Form
              </h3>
              <p className="mt-2 text-sm text-[#5A6577] leading-relaxed prose-mobile-justify">
                {INTERNSHIP_PROGRAM.howToApplySteps[0]}
              </p>
              <a
                href={INTERNSHIP_PROGRAM.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1B2B48] px-4 sm:px-5 py-2 sm:py-2.5 text-[13px] sm:text-sm font-medium text-white hover:bg-[#121E33] transition-colors"
              >
                Open Google Application Form
                <ExternalLink className="h-4 w-4" />
              </a>
              <p className="mt-3 text-xs text-[#64748B] break-all">
                Form link: {INTERNSHIP_PROGRAM.googleFormUrl}
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF9F6] border border-[#E2E8F0] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7B4F]">
                Alternative Option
              </p>
              <h3 className="font-serif-brand text-2xl font-semibold text-[#1B2B48] mt-1">
                Apply via Email
              </h3>
              <p className="mt-2 text-sm text-[#5A6577] leading-relaxed prose-mobile-justify">
                {INTERNSHIP_PROGRAM.howToApplySteps[1]}
              </p>
              <a
                href={`mailto:${INTERNSHIP_PROGRAM.applyEmail}?subject=Application%20for%20Online%20Research%20Internship`}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 sm:px-5 py-2 sm:py-2.5 text-[13px] sm:text-sm font-medium text-[#1B2B48] hover:border-[#1B2B48] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#9A7B4F]" />
                {INTERNSHIP_PROGRAM.applyEmail}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
