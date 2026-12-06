import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, Compass } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { usePageSEO } from '../hooks/usePageSEO';
import { ResilientImage } from '../components/ResilientImage';
import { InteractiveEnquiryPlanner } from '../components/InteractiveEnquiryPlanner';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  usePageSEO({
    title: service
      ? `${service.title} | Meridian Heavy Lifting`
      : 'Service Not Found | Meridian Heavy Lifting',
    description:
      service?.description ||
      'Professional crane rental and heavy lifting services for construction, industrial machinery, and infrastructure projects.',
  });

  if (!service) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-28 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-[#D7263D] mb-3">Service Not Found</p>
        <h1 className="text-3xl font-extrabold text-[#011936]">
          We could not find that crane rental service.
        </h1>
        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 bg-[#011936] px-6 py-3 text-sm font-semibold text-white hover:bg-[#082447]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>View All Services</span>
        </Link>
      </div>
    );
  }

  const relatedServices = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <div className="bg-white text-[#17212B]">
      {/* ================================================================
          DISTINCT HERO COMPOSITIONS BY SERVICE VARIANT (4 ARCHITECTURES)
         ================================================================ */}
      {service.layoutVariant === 'split-dark' && (
        <section className="bg-[#011936] text-white border-b border-white/10">
          <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 px-4 py-14 sm:px-6 lg:px-10 lg:py-20 flex flex-col justify-between">
              <div>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#0197F6] hover:text-white mb-6"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Crane Rental Services · {service.number}</span>
                </Link>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
                  {service.title}
                </h1>
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#DCE6EF]/85">
                  {service.description}
                </p>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-4 pt-6 border-t border-white/12">
                <a
                  href="#service-enquiry"
                  className="inline-flex items-center gap-2 bg-[#D7263D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B51D31]"
                >
                  <span>Discuss Your Lifting Requirements</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <span className="font-mono text-xs text-[#8794A5]">
                  {service.technicalMarker}
                </span>
              </div>
            </div>
            <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[480px]">
              <ResilientImage
                src={service.image}
                alt={service.imageAlt}
                loading="eager"
                className="h-full w-full object-cover"
                fallbackLabel={service.title}
              />
            </div>
          </div>
        </section>
      )}

      {service.layoutVariant === 'editorial-band' && (
        <section className="relative bg-[#011936] text-white overflow-hidden">
          <div className="relative h-[420px] sm:h-[480px] w-full">
            <ResilientImage
              src={service.image}
              alt={service.imageAlt}
              loading="eager"
              className="h-full w-full object-cover"
              fallbackLabel={service.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#011936] via-[#011936]/65 to-[#011936]/30" />
            <div className="absolute inset-0 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12">
              <div className="flex items-center gap-3 font-mono text-xs text-[#0197F6] mb-3">
                <Link to="/services" className="hover:text-white">
                  Services
                </Link>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">Service {service.number}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#DCE6EF]">{service.technicalMarker}</span>
              </div>
              <h1 className="max-w-4xl text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.06]">
                {service.title}
              </h1>
            </div>
          </div>
          <div className="border-t border-white/12 bg-[#011936]">
            <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <p className="max-w-3xl text-base leading-relaxed text-[#DCE6EF]/85">
                {service.description}
              </p>
              <a
                href="#service-enquiry"
                className="inline-flex items-center justify-center gap-2 bg-[#D7263D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B51D31] whitespace-nowrap shrink-0"
              >
                <span>Request a Crane Rental Quote</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      )}

      {service.layoutVariant === 'asymmetric-left' && (
        <section className="bg-[#F2F5F8] border-b border-[#DCE6EF] py-14 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#011936] border border-[#DCE6EF]">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  loading="eager"
                  className="h-full w-full object-cover"
                  fallbackLabel={service.title}
                />
              </div>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#D7263D] hover:text-[#011936]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Service {service.number} · {service.technicalMarker}</span>
              </Link>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#011936] leading-[1.08]">
                {service.title}
              </h1>
              <p className="text-base leading-relaxed text-[#17212B]/80">
                {service.description}
              </p>
              <div className="pt-2">
                <a
                  href="#service-enquiry"
                  className="inline-flex items-center gap-2 bg-[#D7263D] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#B51D31]"
                >
                  <span>Get Project Assistance</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {service.layoutVariant === 'blueprint-focus' && (
        <section className="bg-[#011936] blueprint-grid-dark text-white py-16 lg:py-24 border-b border-white/10">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#0197F6] mb-4">
                <Compass className="h-4 w-4" />
                <span>Service {service.number} · {service.technicalMarker}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#DCE6EF]/85">
                {service.description}
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 aspect-[16/9] overflow-hidden border border-white/15 bg-[#082447]">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  loading="eager"
                  className="h-full w-full object-cover"
                  fallbackLabel={service.title}
                />
              </div>
              <div className="lg:col-span-4 bg-[#082447] border border-white/12 p-7 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-[#0197F6] mb-3">Operational Focus</p>
                  <p className="text-sm leading-relaxed text-[#DCE6EF]/85">
                    {service.extendedOverview}
                  </p>
                </div>
                <a
                  href="#service-enquiry"
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-[#D7263D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B51D31]"
                >
                  <span>Request a Lifting Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================================================================
          OVERVIEW & APPLICATIONS (VARIED STRUCTURE)
         ================================================================ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs text-[#0197F6]">Service Overview</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#011936]">
              Practical Lifting Support Aligned to Your Site Conditions.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/80">
              {service.extendedOverview}
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#D7263D] mb-4">Relevant Applications</p>
            <div className="divide-y divide-[#DCE6EF] border-y border-[#DCE6EF]">
              {service.applications.map((app, idx) => (
                <div key={app} className="py-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#0197F6] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#011936]">{app}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          PROJECT CONSIDERATIONS
         ================================================================ */}
      <section className="py-16 lg:py-24 bg-[#F2F5F8] border-y border-[#DCE6EF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#0197F6] mb-3">Pre-Lift Review</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#011936]">
              Key Project Considerations We Discuss Before Mobilisation.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.considerations.map((item, idx) => (
              <div key={item.title} className="bg-white border border-[#DCE6EF] p-7">
                <span className="font-mono text-xs font-semibold text-[#D7263D] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#011936]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#17212B]/75">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SERVICE-SPECIFIC FAQS & RELATED SERVICES
         ================================================================ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#D7263D] mb-3">Service Questions</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#011936] mb-6">
              Common Enquiries for {service.shortTitle}
            </h2>
            <div className="divide-y divide-[#DCE6EF] border-y border-[#DCE6EF]">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#011936]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[#0197F6]' : 'text-[#8794A5]'
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm leading-relaxed text-[#17212B]/80">{faq.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#0197F6] mb-3">Related Lifting Services</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#011936] mb-6">
              Complementary Crane Support
            </h2>
            <div className="space-y-4">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group flex items-center justify-between gap-4 border border-[#DCE6EF] p-5 hover:border-[#0197F6] transition-colors"
                >
                  <div>
                    <span className="font-mono text-xs text-[#8794A5] tabular-nums">
                      {rel.number}
                    </span>
                    <h3 className="text-base font-bold text-[#011936] group-hover:text-[#0197F6] transition-colors">
                      {rel.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#17212B]/75 line-clamp-2">
                      {rel.summary}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#D7263D]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          TAILORED SERVICE ENQUIRY PLANNER
         ================================================================ */}
      <section id="service-enquiry">
        <InteractiveEnquiryPlanner
          defaultService={service.title}
          heading={`DISCUSS ${service.shortTitle.toUpperCase()} SUPPORT.`}
        />
      </section>
    </div>
  );
};
