import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Crane Rental Services', to: '/services' },
  { label: 'Equipment', to: '/equipment' },
  { label: 'Industries', to: '/industries' },
  { label: 'Projects', to: '/projects' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#011936]/98 border-b border-white/10 shadow-sm'
          : 'bg-[#011936] border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0197F6]"
          aria-label={`${COMPANY_INFO.name} Home`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M4 24H24" stroke="#DCE6EF" strokeWidth="2" />
            <path d="M8 24V6L24 3" stroke="#FFFFFF" strokeWidth="2.2" />
            <path d="M8 13L17 4.5" stroke="#0197F6" strokeWidth="2" />
            <path d="M21 4V16" stroke="#D7263D" strokeWidth="2" />
            <rect x="18.5" y="16" width="5" height="3.5" fill="#D7263D" />
          </svg>
          <span className="font-display text-base font-extrabold tracking-tight text-white whitespace-nowrap">
            {COMPANY_INFO.wordmark}
          </span>
        </Link>

        {/* Zone 2: Centered Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 2xl:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active ? 'text-white' : 'text-[#DCE6EF]/80 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#0197F6] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Contact Number & Primary Crimson CTA */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href={COMPANY_INFO.phoneHref}
            className="hidden md:inline-flex items-center gap-1.5 font-mono text-xs text-[#DCE6EF] hover:text-[#0197F6] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-[#0197F6]" aria-hidden="true" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>

          <Link
            to="/request-quote"
            className="inline-flex items-center justify-center bg-[#D7263D] px-4 py-2 text-xs sm:text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#B51D31] whitespace-nowrap shrink-0"
          >
            Request a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex xl:hidden h-10 w-10 items-center justify-center border border-white/15 text-white hover:border-[#0197F6] hover:text-[#0197F6] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-white/10 bg-[#011936] px-4 pb-6 pt-4 sm:px-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center justify-between py-3 text-sm font-medium transition-colors ${
                    active ? 'text-[#0197F6]' : 'text-white/90 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="h-[2px] w-5 bg-[#0197F6]" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-mono text-sm text-[#DCE6EF] hover:text-[#0197F6] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#0197F6]" aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <Link
              to="/request-quote"
              className="inline-flex items-center justify-center bg-[#D7263D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B51D31]"
            >
              Request a Lifting Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
