import SeoHead from '../components/common/SeoHead';
import { SITE_CONFIG } from '../data/siteConfig';

const PRIVACY_SECTIONS = [
  {
    title: '1. Introduction',
    paragraphs: [
      `${SITE_CONFIG.firmName} ("we", "our" or "us") respects the privacy of visitors to its website. This Privacy Policy explains how we collect and use personal information submitted through our website.`,
    ],
  },
  {
    title: '2. Information We Collect',
    paragraphs: [
      'When you voluntarily submit an enquiry through our Contact Us form, we collect the following personal information:',
    ],
    bullets: ['Name', 'Email address', 'Phone number'],
    afterBullets: [
      'We do not require visitors to provide any additional personal information through the Contact Us form.',
    ],
  },
  {
    title: '3. Purpose of Collection',
    paragraphs: [
      'We collect and process the above information solely for the following purposes:',
    ],
    bullets: [
      'To acknowledge and respond to enquiries.',
      'To communicate with visitors regarding their submitted enquiries.',
      'To provide relevant responses to questions or requests submitted through the website.',
    ],
    afterBullets: [
      'We do not use the information submitted through the Contact Us form for marketing, advertising or promotional communications.',
    ],
  },
  {
    title: '4. Sharing of Information',
    paragraphs: [
      'We do not sell, rent or commercially disclose personal information collected through the Contact Us form.',
      'Personal information may be disclosed where required by applicable law or pursuant to a lawful request from a competent authority.',
    ],
  },
  {
    title: '5. Cookies and Tracking Technologies',
    paragraphs: [
      'Our website does not use Google Analytics, advertising trackers, reCAPTCHA, WhatsApp integrations or similar third-party tracking services, as applicable to our current website configuration.',
    ],
  },
  {
    title: '6. Data Retention',
    paragraphs: [
      'We retain personal information only for as long as reasonably necessary to respond to the enquiry and fulfil the purpose for which it was collected, or as required under applicable law.',
    ],
  },
  {
    title: '7. Data Security',
    paragraphs: [
      'We take reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration or destruction.',
    ],
  },
  {
    title: '8. Your Rights',
    paragraphs: [
      'Subject to applicable law, individuals may contact us regarding their personal information, including requests for access, correction, erasure or withdrawal of consent, where applicable.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <SeoHead
        title="Privacy Policy"
        description={`Privacy Policy for ${SITE_CONFIG.firmName}, New Delhi — explaining how personal information submitted through our Contact Us form is collected, used, and protected.`}
        canonicalPath="/privacy-policy"
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: `Privacy Policy | ${SITE_CONFIG.firmName}`,
              description: `Privacy Policy for ${SITE_CONFIG.firmName}.`,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item:
                    typeof window !== 'undefined'
                      ? `${window.location.origin}/`
                      : 'https://arastulaw.com/',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Privacy Policy',
                  item:
                    typeof window !== 'undefined'
                      ? `${window.location.origin}/privacy-policy`
                      : 'https://arastulaw.com/privacy-policy',
                },
              ],
            },
          ],
        }}
      />

      <div className="animate-fade-up">
        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7B4F]">
          Legal Information
        </p>
        <h1 className="font-serif-brand text-[32px] sm:text-4xl lg:text-5xl font-semibold text-[#1B2B48] mt-1.5 leading-tight">
          Privacy Policy
        </h1>
        <p className="mt-2.5 text-sm text-[#5A6577]">
          <span className="font-medium text-[#1B2B48]">{SITE_CONFIG.firmName}</span> &middot;{' '}
          <span>Effective Date: [To be inserted]</span>
        </p>
      </div>

      <div className="mt-8 rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-10 shadow-xs space-y-8">
        {PRIVACY_SECTIONS.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="font-serif-brand text-xl sm:text-2xl font-semibold text-[#1B2B48] border-b border-[#E2E8F0] pb-2">
              {section.title}
            </h2>
            {section.paragraphs?.map((text) => (
              <p
                key={text}
                className="text-sm sm:text-[15px] text-[#5A6577] leading-relaxed prose-mobile-justify"
              >
                {text}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-[#5A6577]">
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.afterBullets?.map((text) => (
              <p
                key={text}
                className="text-sm sm:text-[15px] text-[#5A6577] leading-relaxed prose-mobile-justify"
              >
                {text}
              </p>
            ))}
          </section>
        ))}

        <section className="space-y-3">
          <h2 className="font-serif-brand text-xl sm:text-2xl font-semibold text-[#1B2B48] border-b border-[#E2E8F0] pb-2">
            9. Contact Information
          </h2>
          <p className="text-sm sm:text-[15px] text-[#5A6577] leading-relaxed">
            For privacy-related queries or requests concerning personal information, you may
            contact us at:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-[#5A6577]">
            <li>
              <strong className="text-[#1B2B48]">Email:</strong>{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-[#1B2B48] underline underline-offset-4 hover:text-[#9A7B4F]"
              >
                {SITE_CONFIG.email}
              </a>
            </li>
            <li>
              <strong className="text-[#1B2B48]">Phone:</strong> {SITE_CONFIG.phone}
            </li>
            <li>
              <strong className="text-[#1B2B48]">Address:</strong> {SITE_CONFIG.address}
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif-brand text-xl sm:text-2xl font-semibold text-[#1B2B48] border-b border-[#E2E8F0] pb-2">
            10. Changes to This Policy
          </h2>
          <p className="text-sm sm:text-[15px] text-[#5A6577] leading-relaxed prose-mobile-justify">
            We may update this Privacy Policy from time to time. Any changes will be published on
            this page with an updated effective date.
          </p>
        </section>
      </div>
    </div>
  );
}
