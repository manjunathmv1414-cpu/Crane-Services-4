import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, INDUSTRIES, SERVICES } from '../data/siteData';

export const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-[#011936] text-white border-t border-white/10">
      {/* Subtle Engineering Wireframe Background Pattern */}
      <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-70" aria-hidden="true" />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-[520px] opacity-[0.07]"
        viewBox="0 0 520 640"
        fill="none"
      >
        <line x1="60" y1="640" x2="480" y2="40" stroke="#0197F6" strokeWidth="1.5" />
        <line x1="120" y1="640" x2="520" y2="90" stroke="#DCE6EF" strokeWidth="1" />
        <line x1="220" y1="0" x2="220" y2="640" stroke="#DCE6EF" strokeWidth="0.75" strokeDasharray="6 6" />
        <circle cx="380" cy="180" r="110" stroke="#0197F6" strokeWidth="1" />
        <line x1="270" y1="180" x2="490" y2="180" stroke="#0197F6" strokeWidth="0.75" />
      </svg>

      <div className="relative mx-auto max-w-[1440px] px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-14 border-b border-white/10">
          {/* Brand & Summary */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="inline-flex items-center gap-2.5 text-white">
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path d="M4 24H24" stroke="#DCE6EF" strokeWidth="2" />
                <path d="M8 24V6L24 3" stroke="#FFFFFF" strokeWidth="2.2" />
                <path d="M8 13L17 4.5" stroke="#0197F6" strokeWidth="2" />
                <path d="M21 4V16" stroke="#D7263D" strokeWidth="2" />
                <rect x="18.5" y="16" width="5" height="3.5" fill="#D7263D" />
              </svg>
              <span className="font-display text-lg font-extrabold tracking-tight">
                {COMPANY_INFO.wordmark}
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[#DCE6EF]/80">
              Professional crane rental and heavy lifting solutions supporting construction
              companies, industrial facilities, infrastructure developers, and machinery
              relocation projects.
            </p>

            <div className="space-y-3 pt-1 text-sm text-[#DCE6EF]">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-3 hover:text-[#0197F6] transition-colors font-mono tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#0197F6]" aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="flex items-center gap-3 hover:text-[#0197F6] transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#0197F6]" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-start gap-3 text-[#DCE6EF]/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0197F6]" aria-hidden="true" />
                <span className="text-xs leading-relaxed">
                  {COMPANY_INFO.addressLine1}
                  <br />
                  {COMPANY_INFO.addressLine2}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#DCE6EF]/80 hover:text-white transition-colors"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5 text-[#0197F6]" aria-hidden="true" />
              </a>
              <span className="text-white/20" aria-hidden="true">·</span>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#DCE6EF]/80 hover:text-white transition-colors"
              >
                YouTube <ArrowUpRight className="h-3.5 w-3.5 text-[#0197F6]" aria-hidden="true" />
              </a>
              <span className="text-white/20" aria-hidden="true">·</span>
              <Link
                to="/request-quote"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#D7263D] hover:text-white transition-colors"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#0197F6] mb-5">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-[#DCE6EF]/80">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/equipment" className="hover:text-white transition-colors">Equipment</Link></li>
              <li><Link to="/process" className="hover:text-white transition-colors">Work Process</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/insights" className="hover:text-white transition-colors">Insights</Link></li>
              <li><Link to="/faqs" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Crane Rental Services */}
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#0197F6] mb-5">
              Crane Rental Services
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm text-[#DCE6EF]/80">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-white transition-colors inline-flex items-baseline gap-2"
                  >
                    <span className="font-mono text-[11px] text-[#8794A5] tabular-nums">
                      {service.number}
                    </span>
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries Served */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#0197F6] mb-5">
              Industries Served
            </h2>
            <ul className="space-y-2.5 text-sm text-[#DCE6EF]/80">
              {INDUSTRIES.map((industry) => (
                <li key={industry.id}>
                  <Link
                    to={`/industries#${industry.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {industry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-col gap-4 pt-8 text-xs text-[#8794A5] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/20" aria-hidden="true">·</span>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-white/20" aria-hidden="true">·</span>
            <Link to="/request-quote" className="hover:text-white transition-colors">
              Project Enquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
