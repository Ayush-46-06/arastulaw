import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Mail, MapPin } from 'lucide-react';
import { INTERNSHIP_PROGRAM, SITE_CONFIG } from '../../data/siteConfig';
import SocialLinks from '../common/SocialLinks';

export default function Footer({ onOpenDisclaimer }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F5F5F5] border-t border-[#E5E7EB] text-[#2C3545] print:hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img
                src="/arastu-logo.jpg"
                alt="Arastu Legal Consulting  Advocates & Solicitors"
                className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs object-contain"
              />
              <div>
                <h3 className="font-serif-brand text-[26px] sm:text-3xl font-semibold text-[#1B2B48] leading-none">
                  {SITE_CONFIG.firmName}
                </h3>
                <p className="text-[11px] sm:text-xs tracking-wide text-[#64748B] mt-1">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </div>
            <p className="text-[13.5px] sm:text-sm text-[#5A6577] leading-relaxed prose-mobile-justify">
              A New Delhi based boutique law firm delivering focused legal consulting,
              litigation, arbitration &amp; mediation, and regulatory compliance services.
            </p>
            <div className="pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9A7B4F] mb-2.5">
                Connect With Us
              </p>
              <SocialLinks size="sm" />
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#1B2B48] mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#1B2B48] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#1B2B48] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#1B2B48] transition-colors">
                  Blog &amp; Legal Insights
                </Link>
              </li>
              <li>
                <Link to="/internship" className="hover:text-[#1B2B48] transition-colors">
                  Internship Programme
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#1B2B48] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href={INTERNSHIP_PROGRAM.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#9A7B4F] hover:text-[#1B2B48] font-medium transition-colors"
                >
                  Apply for Internship <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#1B2B48] mb-4">
              Office &amp; Contact
            </h4>
            <ul className="space-y-3 text-sm text-[#5A6577]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#9A7B4F] mt-0.5 shrink-0" />
                <span className="prose-mobile-justify">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#9A7B4F] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[#1B2B48] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#9A7B4F] mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>
            &copy; {year} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/privacy-policy"
              className="hover:text-[#1B2B48] underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            <button
              type="button"
              onClick={onOpenDisclaimer}
              className="hover:text-[#1B2B48] underline underline-offset-4 cursor-pointer"
            >
              Bar Council Disclaimer
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
