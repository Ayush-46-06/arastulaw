import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronRight, Clock, Mail, MapPin, Menu, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

const NAV_ITEMS = [
  { to: '/', label: 'Arastu Law', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/blog', label: 'Blog' },
  { to: '/internship', label: 'Internship' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ onOpenSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 print:hidden">
      {/* Executive Top Utility Strip (desktop only so mobile remains ultra-slim) */}
      <div className="hidden lg:block bg-[#1B2B48] text-[#E2E8F0] border-b border-[#9A7B4F]/45">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 h-8 flex items-center justify-between text-[11.5px] tracking-wide">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <MapPin className="h-3 w-3 text-[#C5A46D]" />
              Chamber 87, Patiala House Courts, India Gate, New Delhi
            </span>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-white/80">
              <Clock className="h-3 w-3 text-[#C5A46D]" />
              {SITE_CONFIG.officeHours}
            </span>
          </div>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#E5C896] transition-colors"
          >
            <Mail className="h-3 w-3 text-[#C5A46D]" />
            {SITE_CONFIG.email}
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? 'bg-white/96 border-b border-[#E2E8F0] shadow-sm'
            : 'bg-[#FAF9F6]/95 border-b border-[#E5E7EB]'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 sm:h-[74px] items-center justify-between gap-3">
            {/* Brand Mark */}
            <Link
              to="/"
              className="flex items-center gap-2.5 sm:gap-3.5 group min-w-0"
              onClick={() => setMobileOpen(false)}
            >
              <div className="rounded-full bg-white p-0.5 ring-1 ring-[#1B2B48]/15 shadow-xs group-hover:ring-[#9A7B4F] group-hover:scale-[1.03] transition-all duration-200 shrink-0">
                <img
                  src="/arastu-emblem.png"
                  alt="Arastu Law emblem"
                  className="h-7 w-7 sm:h-10 sm:w-10 object-contain"
                />
              </div>
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <span className="font-serif-brand text-[20px] sm:text-[30px] font-semibold tracking-tight text-[#1B2B48] leading-none shrink-0 transition-colors group-hover:text-[#9A7B4F]">
                  {SITE_CONFIG.firmName}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:block h-4 w-px bg-[#CBD5E1]"
                />
                <span className="text-[9.5px] sm:text-[12.5px] font-light tracking-wider text-[#64748B] truncate pt-0.5">
                  {SITE_CONFIG.tagline}
                </span>
              </div>
            </Link>

            {/* Desktop Pill Navigation Rail + Search */}
            <div className="hidden md:flex items-center gap-3">
              <nav
                aria-label="Primary navigation"
                className="flex items-center gap-1 rounded-full bg-white/90 border border-[#E2E8F0] p-1 shadow-2xs"
              >
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `rounded-full px-3.5 lg:px-4 py-1.5 text-[13.5px] lg:text-[14px] font-medium tracking-tight transition-all duration-200 ${
                        isActive
                          ? 'bg-[#1B2B48] text-white shadow-xs'
                          : 'text-[#2C3545] hover:bg-[#FAF9F6] hover:text-[#1B2B48]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search articles"
                title="Search insights & blogs (Ctrl+K)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#1B2B48] shadow-2xs hover:border-[#9A7B4F] hover:text-[#9A7B4F] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Search className="h-[17px] w-[17px] stroke-[1.9]" />
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search articles"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#1B2B48] shadow-2xs hover:border-[#9A7B4F] transition-colors"
              >
                <Search className="h-4 w-4 stroke-[1.8]" />
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#1B2B48] shadow-2xs hover:border-[#9A7B4F] transition-colors"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#E5E7EB] bg-white/98 backdrop-blur-md px-4 py-3.5 space-y-1.5 shadow-lg animate-fade-up">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1B2B48] text-white shadow-xs'
                      : 'text-[#2C3545] bg-[#FAF9F6]/70 hover:bg-[#FAF9F6] hover:text-[#1B2B48]'
                  }`
                }
              >
                <span>{item.label}</span>
                <ChevronRight className="h-4 w-4 opacity-70" />
              </NavLink>
            ))}

            <div className="mt-3 pt-3 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B] px-1">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-[#9A7B4F]" />
                Patiala House Courts, New Delhi
              </span>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-[#1B2B48] hover:text-[#9A7B4F]"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
