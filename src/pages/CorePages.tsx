import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import {
  EQUIPMENT_CATEGORIES,
  IMAGES,
  INDUSTRIES,
  PROCESS_STEPS,
  SERVICES,
  WHY_CHOOSE_ITEMS,
} from '../data/siteData';
import { usePageSEO } from '../hooks/usePageSEO';
import { ResilientImage } from '../components/ResilientImage';
import { EquipmentHotspotViewer } from '../components/EquipmentHotspotViewer';

/* ============================================================================
   ABOUT US PAGE
   ============================================================================ */
export const AboutPage: React.FC = () => {
  usePageSEO({
    title: 'About Us | Meridian Heavy Lifting',
    description:
      'Learn about Meridian Heavy Lifting — our mission, operational approach, values, and project-focused crane rental solutions for construction and industrial clients.',
  });

  return (
    <div className="bg-white text-[#17212B]">
      <section className="bg-[#011936] text-white py-16 lg:py-24 blueprint-grid-dark border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs text-[#0197F6]">About Meridian Heavy Lifting</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
              Dependable Heavy Lifting Built Around Project Reality.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#DCE6EF]/85 max-w-2xl">
              We partner with builders, EPC contractors, facility managers, and industrial
              operators to provide practical crane rental and heavy equipment movement support
              grounded in clear pre-lift planning and reliable communication.
            </p>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] overflow-hidden border border-white/15 bg-[#082447]">
            <ResilientImage
              src={IMAGES.capabilitySite}
              alt="Heavy crane rigging on a commercial construction development"
              loading="eager"
              className="h-full w-full object-cover"
              fallbackLabel="About Meridian Heavy Lifting"
            />
          </div>
        </div>
      </section>

      {/* Background, Mission & Vision */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#D7263D] mb-3">Business Background</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#011936]">
              Focused Exclusively on Crane Rental &amp; Industrial Lifting.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#17212B]/80">
              Heavy lifting is rarely an isolated task — it sits directly on the critical path
              of structural steel erection, factory machinery installation, and civil
              infrastructure milestones. Our team focuses on understanding site geometry, load
              parameters, and schedule dependencies before recommending crane support.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-[#F2F5F8] border border-[#DCE6EF] p-8">
              <p className="font-mono text-xs text-[#0197F6] mb-3">Mission</p>
              <h3 className="text-xl font-bold text-[#011936] mb-3">
                Deliver Practical, Transparent Lifting Support
              </h3>
              <p className="text-sm leading-relaxed text-[#17212B]/80">
                To assist construction and industrial businesses with well-coordinated crane
                rental and machinery handling solutions shaped around actual project needs.
              </p>
            </div>
            <div className="bg-[#011936] text-white border border-[#011936] p-8">
              <p className="font-mono text-xs text-[#0197F6] mb-3">Vision</p>
              <h3 className="text-xl font-bold text-white mb-3">
                The First Call for Complex Lifting Requirements
              </h3>
              <p className="text-sm leading-relaxed text-[#DCE6EF]/85">
                To be recognised by project managers and facility engineers as a straightforward,
                technically prepared crane rental partner that moves projects forward with
                confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Approach & Core Values */}
      <section className="py-16 lg:py-24 bg-[#F2F5F8] border-y border-[#DCE6EF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#0197F6] mb-3">Operational Approach</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#011936]">
              Why Industrial &amp; Construction Teams Work With Us.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.number} className="bg-white border border-[#DCE6EF] p-7">
                <span className="font-mono text-xs font-semibold text-[#D7263D] tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#011936]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#17212B]/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE6EF] pt-8">
            <p className="text-sm text-[#17212B]/80">
              Ready to review an upcoming lifting requirement with our team?
            </p>
            <Link
              to="/request-quote"
              className="inline-flex items-center gap-2 bg-[#D7263D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B51D31]"
            >
              <span>Request a Crane Rental Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   CRANE RENTAL SERVICES OVERVIEW PAGE
   ============================================================================ */
export const ServicesOverviewPage: React.FC = () => {
  usePageSEO({
    title: 'Crane Rental Services | Meridian Heavy Lifting',
    description:
      'Explore our eight specialised crane rental and heavy lifting services for construction materials, industrial machinery, structural steel, factories, and infrastructure.',
  });

  return (
    <div className="bg-white text-[#17212B]">
      <section className="bg-[#011936] text-white py-16 lg:py-24 blueprint-grid-dark border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#0197F6] mb-3">Crane Rental Services</p>
          <h1 className="max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Eight Specialist Heavy Lifting &amp; Crane Rental Solutions.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#DCE6EF]/85">
            Select any lifting discipline below to review common applications, pre-lift
            planning considerations, and tailored enquiry options.
          </p>
        </div>
      </section>

      {/* Varied Alternating Editorial Service Bands (avoiding repetitive 8-card grid) */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 divide-y divide-[#DCE6EF]">
          {SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={service.slug}
                className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <Link
                    to={`/services/${service.slug}`}
                    className="block aspect-[16/10] overflow-hidden bg-[#011936] border border-[#DCE6EF] group"
                  >
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackLabel={service.title}
                    />
                  </Link>
                </div>

                <div
                  className={`lg:col-span-6 space-y-5 ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-[#D7263D] font-semibold tabular-nums">
                      {service.number}
                    </span>
                    <span aria-hidden="true" className="text-[#DCE6EF]">/</span>
                    <span className="text-[#0197F6]">{service.technicalMarker}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#011936]">
                    <Link
                      to={`/services/${service.slug}`}
                      className="hover:text-[#0197F6] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h2>

                  <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/80">
                    {service.description}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {service.applications.slice(0, 2).map((app) => (
                      <li
                        key={app}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#17212B]/85"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0197F6]"
                        />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 bg-[#011936] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#082447] transition-colors"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-4 w-4 text-[#0197F6]" />
                    </Link>
                    <Link
                      to={`/request-quote?service=${encodeURIComponent(service.title)}`}
                      className="text-sm font-semibold text-[#D7263D] hover:text-[#011936] transition-colors"
                    >
                      Request a Quote →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   EQUIPMENT PAGE
   ============================================================================ */
export const EquipmentPage: React.FC = () => {
  usePageSEO({
    title: 'Crane Equipment Overview | Meridian Heavy Lifting',
    description:
      'Explore crane rental categories, interactive lift planning markers, and equipment assessment guidance for construction and industrial lifting.',
  });

  return (
    <div className="bg-white text-[#17212B]">
      <section className="bg-[#011936] text-white py-16 lg:py-24 blueprint-grid-dark">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#0197F6] mb-3">Equipment Categories</p>
          <h1 className="max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Right Equipment Selection Starts With Verified Project Data.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#DCE6EF]/85">
            Rather than publishing unverified generic fleet tables, we align crane categories,
            boom reach, and lifting geometry directly to your load weights, working radius,
            and site conditions.
          </p>
        </div>
      </section>

      <EquipmentHotspotViewer compactHeading />

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#D7263D] mb-3">Available Support Categories</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#011936]">
              Crane &amp; Lifting Configurations We Coordinate
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {EQUIPMENT_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="border border-[#DCE6EF] bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/9] overflow-hidden bg-[#011936]">
                    <ResilientImage
                      src={cat.image}
                      alt={cat.imageAlt}
                      className="h-full w-full object-cover"
                      fallbackLabel={cat.name}
                    />
                  </div>
                  <div className="p-7 sm:p-8">
                    <span className="font-mono text-xs text-[#0197F6]">{cat.code}</span>
                    <h3 className="mt-2 text-2xl font-bold text-[#011936]">{cat.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#17212B]/80">
                      {cat.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[#DCE6EF] pt-4">
                      {cat.bestFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#17212B]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D7263D]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="bg-[#F2F5F8] border-t border-[#DCE6EF] px-7 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-xs text-[#8794A5]">{cat.planningNote}</p>
                  <Link
                    to="/request-quote"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D7263D] hover:text-[#011936] whitespace-nowrap shrink-0"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   INDUSTRIES PAGE
   ============================================================================ */
export const IndustriesPage: React.FC = () => {
  usePageSEO({
    title: 'Industries We Support | Meridian Heavy Lifting',
    description:
      'Crane rental and heavy lifting solutions for construction, infrastructure development, manufacturing, warehousing, engineering EPC, and heavy machinery operations.',
  });

  return (
    <div className="bg-white text-[#17212B]">
      <section className="bg-[#011936] text-white py-16 lg:py-24 blueprint-grid-dark">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#0197F6] mb-3">Sector Expertise</p>
          <h1 className="max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Supporting the Industries That Build and Move the World.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#DCE6EF]/85">
            Every sector brings distinct operational tolerances, site access constraints, and
            scheduling priorities. Explore how we coordinate crane rental across six core
            industries.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-16">
          {INDUSTRIES.map((industry, idx) => (
            <div
              key={industry.id}
              id={industry.id}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-[#DCE6EF] pb-16 last:border-b-0"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#011936] border border-[#DCE6EF]">
                  <ResilientImage
                    src={industry.image}
                    alt={industry.imageAlt}
                    className="h-full w-full object-cover"
                    fallbackLabel={industry.title}
                  />
                </div>
              </div>
              <div
                className={`lg:col-span-6 space-y-4 ${
                  idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <span className="font-mono text-xs font-semibold text-[#0197F6] tabular-nums">
                  SECTOR {industry.number}
                </span>
                <h2 className="text-3xl font-extrabold tracking-tight text-[#011936]">
                  {industry.title}
                </h2>
                <p className="text-base font-medium text-[#D7263D]">{industry.headline}</p>
                <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/80">
                  {industry.description}
                </p>
                <div className="pt-3 space-y-2 border-t border-[#DCE6EF]">
                  <p className="font-mono text-[11px] text-[#8794A5]">
                    Typical Lifting Applications
                  </p>
                  {industry.typicalLifts.map((lift) => (
                    <p key={lift} className="flex items-start gap-2.5 text-sm text-[#011936]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0197F6]" />
                      <span>{lift}</span>
                    </p>
                  ))}
                </div>
                <div className="pt-4">
                  <Link
                    to="/request-quote"
                    className="inline-flex items-center gap-2 bg-[#011936] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#082447]"
                  >
                    <span>Discuss {industry.shortTitle} Support</span>
                    <ArrowRight className="h-4 w-4 text-[#0197F6]" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   WORK PROCESS PAGE
   ============================================================================ */
export const ProcessPage: React.FC = () => {
  usePageSEO({
    title: 'Work Process | Meridian Heavy Lifting',
    description:
      'Understand our five-stage crane rental journey from initial enquiry and requirement assessment through planning, coordination, and project execution.',
  });

  const extendedStages = [
    ...PROCESS_STEPS.slice(0, 3),
    {
      number: '04',
      title: 'Site & Schedule Coordination',
      shortTitle: 'Coordination',
      description:
        'Confirm delivery windows, ground preparation readiness, site induction requirements, and designated communication contacts ahead of mobilisation.',
      deliverables: [
        'Verified arrival times and site gate entry details',
        'Alignment with haulage trailers, riggers, or OEM teams',
        'Final pre-mobilisation check on access and weather outlook',
      ],
    },
    {
      ...PROCESS_STEPS[3],
      number: '05',
    },
  ];

  return (
    <div className="bg-white text-[#17212B]">
      <section className="bg-[#011936] text-white py-16 lg:py-24 blueprint-grid-dark">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#0197F6] mb-3">
            <Compass className="h-4 w-4" />
            <span>Work Process</span>
          </div>
          <h1 className="max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Structured Coordination From First Enquiry to Final Placement.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#DCE6EF]/85">
            Every project has unique geometry and constraints. Below is the general workflow
            we follow to keep crane rental clear, predictable, and well prepared.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 divide-y divide-[#DCE6EF] border-y border-[#DCE6EF]">
          {extendedStages.map((stage) => (
            <div
              key={stage.number}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-2">
                <span className="font-mono text-3xl font-bold text-[#0197F6] tabular-nums">
                  {stage.number}
                </span>
              </div>
              <div className="lg:col-span-5">
                <h2 className="text-2xl font-extrabold text-[#011936]">{stage.title}</h2>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#17212B]/80">
                  {stage.description}
                </p>
              </div>
              <div className="lg:col-span-5 bg-[#F2F5F8] border border-[#DCE6EF] p-6 space-y-2.5">
                <p className="font-mono text-[11px] text-[#8794A5]">Typical Stage Inputs</p>
                {stage.deliverables.map((d) => (
                  <p key={d} className="flex items-start gap-2.5 text-sm text-[#011936]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D7263D]" />
                    <span>{d}</span>
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-xs text-[#8794A5] max-w-xl">
            Note: This workflow represents a general customer journey and adapts to the scale,
            access, and regulatory requirements of each individual lift.
          </p>
          <Link
            to="/request-quote"
            className="inline-flex items-center justify-center gap-2 bg-[#D7263D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B51D31] whitespace-nowrap"
          >
            <span>Start Your Project Enquiry</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
