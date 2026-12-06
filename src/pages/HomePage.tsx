import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  MoveUpRight,
} from 'lucide-react';
import {
  FAQS,
  IMAGES,
  INDUSTRIES,
  PROCESS_STEPS,
  PROJECT_CATEGORIES,
  PROJECT_SAMPLES,
  SERVICES,
  WHY_CHOOSE_ITEMS,
} from '../data/siteData';
import { usePageSEO } from '../hooks/usePageSEO';
import { ResilientImage } from '../components/ResilientImage';
import { EquipmentHotspotViewer } from '../components/EquipmentHotspotViewer';
import { InteractiveEnquiryPlanner } from '../components/InteractiveEnquiryPlanner';

const HERO_CAPABILITY_STRIP = [
  { code: '01', label: 'Crane Rental Solutions' },
  { code: '02', label: 'Industrial Lifting Support' },
  { code: '03', label: 'Construction & Infrastructure' },
  { code: '04', label: 'Machinery Relocation' },
];

const CAPABILITY_STATEMENTS = [
  {
    number: '01',
    title: 'Heavy Lifting Support',
    detail:
      'Structured crane rental and vertical hoisting tailored around verified load weights, working radii, and site access geometry.',
  },
  {
    number: '02',
    title: 'Industrial Equipment Movement',
    detail:
      'Careful handling, loading, unloading, and precise positioning of heavy machinery inside plants, warehouses, and staging yards.',
  },
  {
    number: '03',
    title: 'Construction & Infrastructure Assistance',
    detail:
      'Dependable lifting coordination supporting structural steel erection, precast installations, and civil development programmes.',
  },
];

export const HomePage: React.FC = () => {
  usePageSEO({
    title: 'Meridian Heavy Lifting | Crane Rental & Heavy Lifting Services',
    description:
      'Professional crane rental and heavy lifting solutions for construction, industrial operations, machinery relocation, and infrastructure projects.',
  });

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [selectedProjectCategory, setSelectedProjectCategory] = useState<string>('All Categories');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeService = SERVICES[activeServiceIdx];
  const activeIndustry = INDUSTRIES[activeIndustryIdx];
  const activeProcess = PROCESS_STEPS[activeProcessIdx];

  const filteredProjects =
    selectedProjectCategory === 'All Categories'
      ? PROJECT_SAMPLES
      : PROJECT_SAMPLES.filter((p) => p.category === selectedProjectCategory);

  const showcaseProjects = filteredProjects.slice(0, 3);

  const cycleIndustry = (dir: -1 | 1) => {
    setActiveIndustryIdx((prev) => (prev + dir + INDUSTRIES.length) % INDUSTRIES.length);
  };

  return (
    <div className="bg-white text-[#17212B]">
      {/* =================================================================
          SECTION 2: HERO – THE POWER BEHIND EVERY LIFT
         ================================================================= */}
      <section className="relative bg-[#011936] text-white overflow-hidden">
        <div className="relative min-h-[640px] lg:min-h-[700px] flex items-stretch">
          {/* Full-width cinematic crane photograph */}
          <div className="absolute inset-0">
            <ResilientImage
              src={IMAGES.heroCrane}
              alt="All-terrain mobile crane hoisting a heavy structural steel girder over a commercial construction site at twilight"
              loading="eager"
              className="h-full w-full object-cover object-center"
              fallbackLabel="Heavy Crane Lifting Operations"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#011936] via-[#011936]/75 to-[#011936]/25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#011936] to-transparent"
            />
          </div>

          {/* Animated Measurement Rail on Far Left */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden xl:flex absolute left-4 top-12 bottom-12 z-20 flex-col items-center justify-between"
          >
            <span className="font-mono text-[10px] text-[#DCE6EF]/60 tabular-nums">90°</span>
            <div className="relative h-full w-px bg-white/15 my-3 overflow-hidden">
              <div className="animate-lift-track h-14 w-[2px] -ml-[0.5px] bg-[#0197F6]" />
            </div>
            <span className="font-mono text-[10px] text-[#0197F6] tabular-nums">00°</span>
          </div>

          {/* Vertical Technical Label Along Hero Image Right Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-4"
          >
            <div className="h-12 w-px bg-[#0197F6]" />
            <span
              className="font-mono text-[11px] tracking-[0.22em] text-[#DCE6EF]/90 whitespace-nowrap"
              style={{ writingMode: 'vertical-rl' }}
            >
              ENGINEERED FOR THE HEAVIEST CHALLENGES
            </span>
            <div className="h-12 w-px bg-white/25" />
          </div>

          {/* Deep Navy Architectural Text Panel Overlapping Left Side */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[650px] bg-[#011936]/92 backdrop-blur-[2px] p-7 sm:p-10 lg:p-12 border border-white/12"
            >
              {/* Subtle boom-inspired diagonal top corner trim */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 h-[3px] w-24 bg-[#D7263D]"
              />
              <div
                aria-hidden="true"
                className="absolute top-0 left-24 h-[3px] w-16 bg-[#0197F6]"
              />

              <p className="font-mono text-xs tracking-wider text-[#0197F6] mb-5">
                Heavy Lifting. Engineered with Precision.
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.03]">
                HEAVY LIFTING.
                <br />
                <span className="text-[#DCE6EF]">WITHOUT LIMITS.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#DCE6EF]/85">
                Professional crane rental and heavy lifting solutions for construction,
                industrial operations, machinery movement, and infrastructure projects.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link
                  to="/request-quote"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#D7263D] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B51D31] whitespace-nowrap"
                >
                  <span>Request a Lifting Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="#our-services"
                  className="inline-flex items-center justify-center gap-2 border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#0197F6] hover:text-[#0197F6] whitespace-nowrap"
                >
                  <span>Explore Our Services</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Technical Information Strip Anchored Cleanly Full-Width Below Hero Split */}
        <div className="relative z-10 border-t border-white/12 bg-[#011936]">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              {HERO_CAPABILITY_STRIP.map((item) => (
                <div
                  key={item.code}
                  className="flex items-center gap-3.5 py-4 px-2 sm:px-4 first:pl-0"
                >
                  <span className="font-mono text-xs text-[#0197F6] tabular-nums">
                    {item.code}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#DCE6EF]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: INDUSTRIAL CAPABILITY STATEMENT
         ================================================================= */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Asymmetrical Large Photograph */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="aspect-[4/3] lg:aspect-[4/5] w-full overflow-hidden bg-[#011936] border border-[#DCE6EF]">
                  <ResilientImage
                    src={IMAGES.capabilitySite}
                    alt="Crane boom and heavy rigging hook block lowering a precast concrete structural beam on a construction site"
                    className="h-full w-full object-cover"
                    fallbackLabel="Construction Heavy Lifting"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#DCE6EF] pt-3 text-xs text-[#8794A5]">
                  <span className="font-mono text-[#011936]">Operational Capability</span>
                  <span className="font-mono tabular-nums">Construction · Industrial · Civil</span>
                </div>
              </div>
            </div>

            {/* Right Oversized Heading & Vertically Arranged Capability Statements */}
            <div className="lg:col-span-7 lg:pt-2">
              <p className="font-mono text-xs font-medium tracking-wider text-[#D7263D] mb-4">
                Industrial Capability Statement
              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#011936] leading-[1.08] max-w-2xl">
                MORE THAN CRANE RENTAL. WE MOVE PROJECTS FORWARD.
              </h2>

              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#17212B]/80">
                From construction material handling to complex machinery positioning, we
                support businesses with practical lifting and equipment movement solutions
                designed around project requirements.
              </p>

              {/* Three Vertically Arranged Capability Statements */}
              <div className="mt-12 divide-y divide-[#DCE6EF] border-y border-[#DCE6EF]">
                {CAPABILITY_STATEMENTS.map((cap) => (
                  <div
                    key={cap.number}
                    className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                  >
                    <div className="sm:col-span-2">
                      <span className="font-mono text-3xl sm:text-4xl font-semibold text-[#0197F6] tabular-nums">
                        {cap.number}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="text-xl font-bold text-[#011936]">{cap.title}</h3>
                      <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#17212B]/75">
                        {cap.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#011936] hover:text-[#D7263D] transition-colors"
                >
                  <span>About Our Lifting Approach</span>
                  <ArrowRight className="h-4 w-4 text-[#D7263D]" aria-hidden="true" />
                </Link>
                <span className="text-[#DCE6EF]" aria-hidden="true">|</span>
                <Link
                  to="/process"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#011936] hover:text-[#0197F6] transition-colors"
                >
                  <span>See How We Plan Projects</span>
                  <ArrowRight className="h-4 w-4 text-[#0197F6]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: OUR SERVICES – INTERACTIVE SERVICE DISCOVERY
         ================================================================= */}
      <section
        id="our-services"
        className="relative bg-[#011936] text-white py-20 lg:py-28 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-75"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-white/12 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#0197F6] mb-3">
                Our Services
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-white leading-[1.1]">
                Built Around Your Lifting Requirements.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#DCE6EF] hover:text-[#0197F6] transition-colors whitespace-nowrap"
            >
              <span>View All 8 Crane Rental Services</span>
              <ArrowRight className="h-4 w-4 text-[#0197F6]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Interactive 8-Service Selector */}
            <div
              role="tablist"
              aria-label="Crane Rental Services"
              className="lg:col-span-5 flex flex-col divide-y divide-white/10 border-y border-white/10"
            >
              {SERVICES.map((service, index) => {
                const isActive = index === activeServiceIdx;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveServiceIdx(index)}
                    className={`group flex items-center justify-between gap-4 py-4 px-4 text-left transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#082447] text-white'
                        : 'text-[#DCE6EF]/75 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                          isActive ? 'text-[#D7263D]' : 'text-[#0197F6]/80'
                        }`}
                      >
                        {service.number}
                      </span>
                      <span className="text-sm sm:text-[15px] font-semibold truncate">
                        {service.title}
                      </span>
                    </div>
                    <ArrowRight
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                        isActive
                          ? 'text-[#0197F6] translate-x-0.5'
                          : 'text-white/25 group-hover:text-white/60'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Photographic Visualisation & Service Details */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-[#082447] border border-white/12">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#011936]">
                <ResilientImage
                  key={activeService.slug}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  className="h-full w-full object-cover transition-opacity duration-300"
                  fallbackLabel={activeService.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#082447] via-transparent to-[#011936]/30"
                />
                {/* Technical Marker Overlay */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-[#DCE6EF]">
                  <span className="bg-[#011936]/90 px-3 py-1.5 tabular-nums border border-white/10">
                    SERVICE {activeService.number} / 08
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-2 bg-[#011936]/90 px-3 py-1.5 border border-white/10 text-[#0197F6]">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeService.technicalMarker}
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-9 space-y-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    {activeService.number}. {activeService.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#DCE6EF]/85">
                    {activeService.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/10 pt-5">
                  {activeService.applications.slice(0, 2).map((app) => (
                    <div key={app} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#DCE6EF]/85">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0197F6]" aria-hidden="true" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    to={`/services/${activeService.slug}`}
                    className="inline-flex items-center gap-2 bg-[#D7263D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B51D31] transition-colors"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/request-quote?service=${encodeURIComponent(activeService.title)}`}
                    className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-[#0197F6] hover:text-[#0197F6] transition-colors"
                  >
                    <span>Request a Crane Rental Quote</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5: THE EQUIPMENT EXPERIENCE – VISUALISE THE LIFT
         ================================================================= */}
      <EquipmentHotspotViewer />

      {/* =================================================================
          SECTION 6: INDUSTRIES WE SUPPORT – HORIZONTAL EDITORIAL SHOWCASE
         ================================================================= */}
      <section className="py-20 lg:py-28 bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#D7263D] mb-3">
                Industries We Support
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#011936] leading-[1.08]">
                SUPPORTING THE INDUSTRIES THAT BUILD AND MOVE THE WORLD.
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => cycleIndustry(-1)}
                aria-label="Previous industry"
                className="flex h-11 w-11 items-center justify-center border border-[#DCE6EF] text-[#011936] hover:border-[#011936] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => cycleIndustry(1)}
                aria-label="Next industry"
                className="flex h-11 w-11 items-center justify-center border border-[#DCE6EF] text-[#011936] hover:border-[#011936] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <Link
                to="/industries"
                className="ml-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#011936] hover:text-[#0197F6] transition-colors whitespace-nowrap"
              >
                <span>All Industries</span>
                <ArrowRight className="h-4 w-4 text-[#0197F6]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Horizontal Editorial Industry Index Strip */}
          <div className="mb-8 flex overflow-x-auto gap-1 border-b border-[#DCE6EF] pb-3">
            {INDUSTRIES.map((industry, idx) => {
              const selected = idx === activeIndustryIdx;
              return (
                <button
                  key={industry.id}
                  type="button"
                  onClick={() => setActiveIndustryIdx(idx)}
                  className={`flex items-baseline gap-2.5 px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#011936] text-white'
                      : 'text-[#17212B]/70 hover:text-[#011936] hover:bg-[#F2F5F8]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      selected ? 'text-[#0197F6]' : 'text-[#8794A5]'
                    }`}
                  >
                    {industry.number}
                  </span>
                  <span>{industry.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Horizontal Editorial Feature Stage with Overlapping Text Panel */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 aspect-[16/10] w-full overflow-hidden bg-[#011936]">
              <ResilientImage
                key={activeIndustry.id}
                src={activeIndustry.image}
                alt={activeIndustry.imageAlt}
                className="h-full w-full object-cover"
                fallbackLabel={activeIndustry.title}
              />
            </div>

            <div className="lg:col-span-5 lg:-ml-20 relative z-10 mt-6 lg:mt-0 bg-[#011936] text-white p-7 sm:p-10 border border-white/10 shadow-lg">
              <div className="flex items-center justify-between text-xs font-mono text-[#0197F6] mb-4">
                <span className="tabular-nums">SECTOR {activeIndustry.number} / 06</span>
                <span className="text-[#8794A5]">{activeIndustry.shortTitle}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {activeIndustry.title}
              </h3>

              <p className="mt-2 text-sm font-medium text-[#DCE6EF]">
                {activeIndustry.headline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#DCE6EF]/80">
                {activeIndustry.description}
              </p>

              <div className="mt-6 border-t border-white/12 pt-5 space-y-2">
                {activeIndustry.typicalLifts.map((lift) => (
                  <p key={lift} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#DCE6EF]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D7263D]" aria-hidden="true" />
                    <span>{lift}</span>
                  </p>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between pt-4 border-t border-white/12">
                <Link
                  to={`/industries#${activeIndustry.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#0197F6] transition-colors"
                >
                  <span>Explore Sector Support</span>
                  <ArrowRight className="h-4 w-4 text-[#0197F6]" aria-hidden="true" />
                </Link>
                <Link
                  to="/request-quote"
                  className="text-xs font-semibold text-[#D7263D] hover:text-white transition-colors"
                >
                  Enquire →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 7: PROJECT EXECUTION – HORIZONTAL ENGINEERING TIMELINE
         ================================================================= */}
      <section className="py-20 lg:py-28 bg-[#F2F5F8] blueprint-grid-light border-y border-[#DCE6EF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-14">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#0197F6] mb-3">
                Project Execution
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#011936] leading-[1.1]">
                From Requirement to Lift.
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#17212B]/75">
              A general overview of how customers coordinate crane rental support with our team.
              Exact steps and planning depth vary depending on site conditions and lift complexity.
            </p>
          </div>

          {/* Curved Engineering Path SVG (Desktop) */}
          <div className="relative mb-8 hidden lg:block" aria-hidden="true">
            <svg viewBox="0 0 1200 90" fill="none" className="w-full h-20">
              <path
                d="M 80 65 C 240 15, 360 15, 450 55 C 540 90, 680 15, 810 45 C 930 70, 1020 20, 1120 45"
                stroke="#DCE6EF"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
              <path
                d="M 80 65 C 240 15, 360 15, 450 55 C 540 90, 680 15, 810 45 C 930 70, 1020 20, 1120 45"
                stroke="#0197F6"
                strokeWidth="2.5"
                strokeDasharray="1200"
                strokeDashoffset={1200 - ((activeProcessIdx + 1) / PROCESS_STEPS.length) * 1200}
                className="transition-all duration-500"
              />
            </svg>
          </div>

          {/* Interactive 4-Step Engineering Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = idx === activeProcessIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveProcessIdx(idx)}
                  className={`text-left p-6 sm:p-7 border transition-colors duration-150 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#011936] text-white border-[#011936]'
                      : 'bg-white text-[#17212B] border-[#DCE6EF] hover:border-[#0197F6]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={`font-mono text-2xl font-bold tabular-nums ${
                          isSelected ? 'text-[#0197F6]' : 'text-[#D7263D]'
                        }`}
                      >
                        Step {step.number}
                      </span>
                      <span
                        className={`h-2.5 w-2.5 ${
                          isSelected ? 'bg-[#0197F6]' : 'bg-[#DCE6EF]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3
                      className={`text-lg font-bold leading-snug ${
                        isSelected ? 'text-white' : 'text-[#011936]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isSelected ? 'text-[#DCE6EF]/85' : 'text-[#17212B]/75'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>

                  <div
                    className={`mt-6 pt-4 border-t text-xs font-mono ${
                      isSelected
                        ? 'border-white/15 text-[#0197F6]'
                        : 'border-[#DCE6EF] text-[#8794A5]'
                    }`}
                  >
                    {isSelected ? 'Viewing stage checklist below' : 'Select to inspect stage'}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Key Focus Bar + CTA */}
          <div className="mt-8 bg-white border border-[#DCE6EF] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono text-xs text-[#0197F6] tabular-nums">
                Stage {activeProcess.number} Focus · {activeProcess.title}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#17212B]">
                {activeProcess.deliverables.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-[#D7263D] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <Link
              to="/request-quote"
              className="inline-flex items-center justify-center gap-2 bg-[#D7263D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B51D31] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 8: PROJECT SHOWCASE – ASYMMETRICAL EDITORIAL GALLERY
         ================================================================= */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#D7263D] mb-3">
                Project Showcase
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#011936] leading-[1.1]">
                Heavy Lifting in Action.
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#011936] hover:text-[#0197F6] transition-colors whitespace-nowrap"
            >
              <span>Explore Full Project Layout Gallery</span>
              <ArrowRight className="h-4 w-4 text-[#0197F6]" aria-hidden="true" />
            </Link>
          </div>

          <p className="mb-8 text-xs sm:text-sm text-[#8794A5] border-b border-[#DCE6EF] pb-4">
            Representative sample layouts illustrating how verified project photography and lift
            case details are presented once published by your company.
          </p>

          {/* Interactive Category Filter Bar */}
          <div className="mb-10 flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const selected = selectedProjectCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedProjectCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-[#011936] text-white'
                      : 'bg-[#F2F5F8] text-[#17212B]/80 hover:bg-[#DCE6EF] hover:text-[#011936]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Asymmetrical Editorial Composition: 1 Large Featured + 2 Supporting */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {showcaseProjects[0] && (
              <Link
                to={`/projects/${showcaseProjects[0].slug}`}
                className={`group relative overflow-hidden bg-[#011936] border border-[#DCE6EF] flex flex-col justify-end min-h-[420px] lg:min-h-[540px] ${
                  showcaseProjects.length > 1 ? 'lg:col-span-7' : 'lg:col-span-12'
                }`}
              >
                <ResilientImage
                  src={showcaseProjects[0].image}
                  alt={showcaseProjects[0].imageAlt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  fallbackLabel={showcaseProjects[0].title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#011936] via-[#011936]/45 to-transparent"
                />
                <div className="relative z-10 p-7 sm:p-9 text-white">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#0197F6] mb-2">
                    <span>{showcaseProjects[0].category}</span>
                    <span aria-hidden="true" className="text-white/40">·</span>
                    <span className="text-[#DCE6EF]/80">Sample Layout</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white group-hover:text-[#0197F6] transition-colors">
                    {showcaseProjects[0].title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm text-[#DCE6EF]/85 leading-relaxed">
                    {showcaseProjects[0].summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                    <span>View Sample Specification</span>
                    <MoveUpRight className="h-3.5 w-3.5 text-[#D7263D]" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            )}

            {showcaseProjects.length > 1 && (
              <div className="lg:col-span-5 flex flex-col gap-6">
                {showcaseProjects.slice(1, 3).map((project) => (
                  <Link
                    key={project.slug}
                    to={`/projects/${project.slug}`}
                    className="group relative flex-1 overflow-hidden bg-[#011936] border border-[#DCE6EF] flex flex-col justify-end min-h-[258px]"
                  >
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackLabel={project.title}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#011936] via-[#011936]/55 to-transparent"
                    />
                    <div className="relative z-10 p-6 text-white">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-[#0197F6] mb-1.5">
                        <span>{project.category}</span>
                        <span aria-hidden="true" className="text-white/40">·</span>
                        <span className="text-[#DCE6EF]/75">Sample Layout</span>
                      </div>
                      <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-[#0197F6] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#DCE6EF]/80 line-clamp-2">
                        {project.summary}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 9: WHY BUSINESSES CHOOSE US – SPLIT-SCREEN
         ================================================================= */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-t border-[#DCE6EF]">
        {/* Left Side: Full-Bleed Industrial Photo with Crimson-Red Graphic Overlay */}
        <div className="relative lg:col-span-5 min-h-[420px] lg:min-h-[680px] bg-[#011936] overflow-hidden flex flex-col justify-between p-8 sm:p-12 text-white">
          <ResilientImage
            src={IMAGES.structuralSteel}
            alt="Structural steel I-beam hoisted into place by crane rigging"
            className="absolute inset-0 h-full w-full object-cover"
            fallbackLabel="Industrial Precision"
          />
          {/* Crimson-red structured geometric graphic overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#011936]/60 mix-blend-multiply"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-2/3 bg-[#D7263D]/78"
            style={{ clipPath: 'polygon(0 0, 100% 0, 68% 100%, 0% 100%)' }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 diagonal-engineering-lines opacity-35"
          />

          <div className="relative z-10">
            <p className="font-mono text-xs tracking-wider text-white/90">
              Operational Confidence
            </p>
          </div>

          <div className="relative z-10 max-w-md space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.1] text-white">
              Engineered Preparation. Straightforward Communication.
            </h2>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              Serious construction and industrial teams need lifting partners who ask the right
              technical questions before equipment reaches the site gate.
            </p>
          </div>
        </div>

        {/* Right Side: Six Structured Value Propositions */}
        <div className="lg:col-span-7 bg-[#F2F5F8] px-6 py-16 sm:px-10 lg:px-14 lg:py-20 flex flex-col justify-center">
          <p className="font-mono text-xs font-medium tracking-wider text-[#0197F6] mb-3">
            Why Businesses Choose Us
          </p>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#011936] mb-10">
            Built for Practical Site Execution.
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t border-[#DCE6EF] pt-8">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.number} className="space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-[#D7263D] tabular-nums">
                    {item.number}
                  </span>
                  <h4 className="text-base font-bold text-[#011936]">{item.title}</h4>
                </div>
                <p className="text-sm leading-relaxed text-[#17212B]/75 pl-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-[#DCE6EF] flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#8794A5] max-w-md">
              All capabilities and equipment arrangements are scoped transparently around your
              confirmed project specifications.
            </p>
            <Link
              to="/request-quote"
              className="inline-flex items-center gap-2 bg-[#011936] px-5 py-3 text-sm font-semibold text-white hover:bg-[#082447] transition-colors whitespace-nowrap"
            >
              <span>Get Project Assistance</span>
              <ArrowRight className="h-4 w-4 text-[#0197F6]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 10: INTERACTIVE PROJECT ENQUIRY PLANNER
         ================================================================= */}
      <section id="project-enquiry">
        <InteractiveEnquiryPlanner />
      </section>

      {/* =================================================================
          SECTION 11: FREQUENTLY ASKED QUESTIONS – TWO-COLUMN
         ================================================================= */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <p className="font-mono text-xs font-medium tracking-wider text-[#D7263D]">
                Frequently Asked Questions
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#011936] leading-[1.1]">
                NEED A CRANE? START WITH THE RIGHT INFORMATION.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/75">
                Clear answers to common questions about crane rental services, machinery
                movement, site preparation, and how to submit your project requirements.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#011936] px-6 py-3 text-sm font-semibold text-white hover:bg-[#082447] transition-colors"
                >
                  <span>Talk to Our Team</span>
                  <ArrowRight className="h-4 w-4 text-[#0197F6]" aria-hidden="true" />
                </Link>
                <Link
                  to="/faqs"
                  className="inline-flex items-center gap-2 border border-[#DCE6EF] px-5 py-3 text-sm font-semibold text-[#011936] hover:border-[#0197F6] transition-colors"
                >
                  <span>View All FAQs</span>
                </Link>
              </div>
            </div>

            {/* Right Interactive Accordion */}
            <div className="lg:col-span-7 divide-y divide-[#DCE6EF] border-y border-[#DCE6EF]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                    >
                      <span className="text-base sm:text-[17px] font-bold text-[#011936] group-hover:text-[#0197F6] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0197F6]' : 'text-[#8794A5]'
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-[#17212B]/80">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 12: FINAL CONVERSION SECTION
         ================================================================= */}
      <section className="relative bg-[#011936] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.infrastructureBridge}
            alt="Heavy crawler and mobile cranes working along an infrastructure bridge corridor at dusk"
            className="h-full w-full object-cover"
            fallbackLabel="Infrastructure Crane Operations"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#011936]/84"
          />
        </div>

        {/* Subtle Electric-Blue Technical Framing Axis */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-8 h-px bg-gradient-to-r from-[#0197F6]/60 via-white/15 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#0197F6] mb-4">
              Start Your Lifting Consultation
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.06]">
              YOUR NEXT LIFT STARTS WITH THE RIGHT PARTNER.
            </h2>
            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#DCE6EF]/85">
              Tell us about your construction, industrial, or machinery lifting requirements.
              Our team is ready to discuss the right support for your project.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
              <Link
                to="/request-quote"
                className="inline-flex items-center justify-center gap-2.5 bg-[#D7263D] px-8 py-4 text-sm font-semibold text-white hover:bg-[#B51D31] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 border border-white/30 px-7 py-4 text-sm font-semibold text-white hover:border-[#0197F6] hover:text-[#0197F6] transition-colors"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
