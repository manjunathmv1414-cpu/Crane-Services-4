import React, { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  MoveUpRight,
  Phone,
} from 'lucide-react';
import {
  COMPANY_INFO,
  FAQS,
  INSIGHTS,
  PROJECT_CATEGORIES,
  PROJECT_SAMPLES,
} from '../data/siteData';
import { usePageSEO } from '../hooks/usePageSEO';
import { ResilientImage } from '../components/ResilientImage';
import { InteractiveEnquiryPlanner } from '../components/InteractiveEnquiryPlanner';
import { GoogleMapsLocation } from '../components/GoogleMapsLocation';

/* ============================================================================
   PROJECTS PORTFOLIO PAGE
   ============================================================================ */
export const ProjectsPage: React.FC = () => {
  usePageSEO({
    title: 'Project Showcase | Meridian Heavy Lifting',
    description:
      'Sample project layout showcase demonstrating construction material lifting, industrial machinery movement, structural installation, and infrastructure crane support.',
  });

  const [category, setCategory] = useState<string>('All Categories');
  const filtered =
    category === 'All Categories'
      ? PROJECT_SAMPLES
      : PROJECT_SAMPLES.filter((p) => p.category === category);

  return (
    <div className="bg-white text-[#17212B]">
      <section className="bg-[#011936] text-white py-16 lg:py-24 blueprint-grid-dark">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#0197F6] mb-3">Project Portfolio</p>
          <h1 className="max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Heavy Lifting in Action — Sample Showcase Layouts.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#DCE6EF]/85">
            These clearly labelled sample entries demonstrate how completed lifting projects,
            photographs, and site considerations are structured once verified project records
            are added.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap gap-2 border-b border-[#DCE6EF] pb-6">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#011936] text-white'
                    : 'bg-[#F2F5F8] text-[#17212B]/80 hover:bg-[#DCE6EF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group border border-[#DCE6EF] bg-white flex flex-col justify-between hover:border-[#0197F6] transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#011936]">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackLabel={project.title}
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#0197F6]">
                      <span>{project.category}</span>
                      <span aria-hidden="true" className="text-[#8794A5]">·</span>
                      <span className="text-[#8794A5]">Sample Layout</span>
                    </div>
                    <h2 className="mt-2 text-xl font-bold text-[#011936] group-hover:text-[#0197F6] transition-colors">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#17212B]/75">
                      {project.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#DCE6EF] flex items-center justify-between text-xs font-semibold text-[#011936]">
                  <span>View Layout Details</span>
                  <MoveUpRight className="h-4 w-4 text-[#D7263D]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   PROJECT DETAIL PAGE
   ============================================================================ */
export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECT_SAMPLES.find((p) => p.slug === slug);

  usePageSEO({
    title: project
      ? `${project.title} | Projects | Meridian Heavy Lifting`
      : 'Project Not Found | Meridian Heavy Lifting',
    description: project?.summary || 'Sample heavy lifting project showcase layout.',
  });

  if (!project) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-28 text-center">
        <h1 className="text-3xl font-extrabold text-[#011936]">Project entry not found.</h1>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 bg-[#011936] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white text-[#17212B]">
      <section className="bg-[#011936] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#0197F6] hover:text-white mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Project Showcase</span>
          </Link>
          <p className="font-mono text-xs text-[#D7263D] mb-2">{project.sampleNotice}</p>
          <h1 className="max-w-4xl text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            {project.title}
          </h1>
          <p className="mt-3 font-mono text-xs text-[#DCE6EF]/75">{project.category}</p>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="aspect-[16/10] overflow-hidden bg-[#011936] border border-[#DCE6EF]">
              <ResilientImage
                src={project.image}
                alt={project.imageAlt}
                loading="eager"
                className="h-full w-full object-cover"
                fallbackLabel={project.title}
              />
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#011936] mb-2">
                  Representative Site Scenario
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/80">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#011936] mb-2">
                  Coordinated Lifting Approach
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/80">
                  {project.approach}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#F2F5F8] border border-[#DCE6EF] p-7 sm:p-8 space-y-6">
              <div>
                <p className="font-mono text-xs text-[#0197F6] mb-2">Key Lift Considerations</p>
                <ul className="space-y-3">
                  {project.keyConsiderations.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#011936]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D7263D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#DCE6EF] pt-6 space-y-3">
                <p className="text-xs text-[#8794A5] leading-relaxed">
                  Have a similar {project.category.toLowerCase()} requirement? Share your site
                  details with our team.
                </p>
                <Link
                  to="/request-quote"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#D7263D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B51D31]"
                >
                  <span>Discuss a Similar Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   INSIGHTS / BLOG PAGE
   ============================================================================ */
export const InsightsPage: React.FC = () => {
  usePageSEO({
    title: 'Industrial Lifting Insights & Crane Guidance | Meridian Heavy Lifting',
    description:
      'Practical articles covering crane rental planning, site preparation, industrial machinery relocation, and structural steel lifting coordination.',
  });

  return (
    <div className="bg-white text-[#17212B]">
      <section className="bg-[#011936] text-white py-16 lg:py-24 blueprint-grid-dark">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#0197F6] mb-3">Insights &amp; Guidance</p>
          <h1 className="max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Practical Knowledge for Safer, Better-Planned Heavy Lifts.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#DCE6EF]/85">
            Field-oriented guides for project managers, site engineers, and facility teams
            preparing for crane mobilisation and heavy machinery movement.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          {INSIGHTS.map((article) => (
            <Link
              key={article.slug}
              to={`/insights/${article.slug}`}
              className="group border border-[#DCE6EF] bg-white flex flex-col justify-between hover:border-[#0197F6] transition-colors"
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden bg-[#011936]">
                  <ResilientImage
                    src={article.image}
                    alt={article.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackLabel={article.title}
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#8794A5]">
                    <span className="text-[#0197F6]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-bold text-[#011936] group-hover:text-[#0197F6] transition-colors leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#17212B]/75">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-7 py-4 border-t border-[#DCE6EF] flex items-center justify-between text-xs font-semibold text-[#011936]">
                <span>Read Guide</span>
                <ArrowRight className="h-4 w-4 text-[#D7263D]" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   INSIGHT ARTICLE DETAIL PAGE
   ============================================================================ */
export const InsightDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = INSIGHTS.find((a) => a.slug === slug);

  usePageSEO({
    title: article
      ? `${article.title} | Insights | Meridian Heavy Lifting`
      : 'Article Not Found | Meridian Heavy Lifting',
    description: article?.excerpt || 'Crane rental and heavy lifting guidance.',
  });

  if (!article) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-28 text-center">
        <h1 className="text-3xl font-extrabold text-[#011936]">Article not found.</h1>
        <Link
          to="/insights"
          className="mt-6 inline-flex items-center gap-2 bg-[#011936] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Insights</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="bg-white text-[#17212B]">
      <header className="bg-[#011936] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#0197F6] hover:text-white mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Lifting Insights</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs text-[#DCE6EF]/75 mb-3">
            <span className="text-[#0197F6]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
            {article.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#DCE6EF]/85 leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="aspect-[16/9] overflow-hidden bg-[#011936] border border-[#DCE6EF]">
          <ResilientImage
            src={article.image}
            alt={article.imageAlt}
            loading="eager"
            className="h-full w-full object-cover"
            fallbackLabel={article.title}
          />
        </div>

        <div className="space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="text-2xl font-bold text-[#011936]">{sec.heading}</h2>
              <p className="text-base leading-relaxed text-[#17212B]/85">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="bg-[#F2F5F8] border border-[#DCE6EF] p-7 space-y-4">
          <h2 className="text-lg font-bold text-[#011936]">Pre-Enquiry Preparation Checklist</h2>
          <ul className="space-y-2.5">
            {article.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#17212B]">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0197F6]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-[#DCE6EF] pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm font-medium text-[#011936]">
            Need help assessing an upcoming lift on your site?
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
    </article>
  );
};

/* ============================================================================
   FAQS PAGE
   ============================================================================ */
export const FaqsPage: React.FC = () => {
  usePageSEO({
    title: 'Frequently Asked Questions | Meridian Heavy Lifting',
    description:
      'Answers to common crane rental, heavy machinery relocation, loading, unloading, and quotation questions.',
  });

  const categories = ['All', ...Array.from(new Set(FAQS.map((f) => f.category)))];
  const [selectedCat, setSelectedCat] = useState('All');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const visibleFaqs =
    selectedCat === 'All' ? FAQS : FAQS.filter((f) => f.category === selectedCat);

  return (
    <div className="bg-white text-[#17212B]">
      <section className="bg-[#011936] text-white py-16 lg:py-24 blueprint-grid-dark">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#0197F6] mb-3">Knowledge Base</p>
          <h1 className="max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Frequently Asked Questions.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#DCE6EF]/85">
            Straightforward information on how our crane rental services work and what to
            share when requesting a quotation.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCat(cat);
                  setOpenIdx(0);
                }}
                className={`px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                  selectedCat === cat
                    ? 'bg-[#011936] text-white'
                    : 'bg-[#F2F5F8] text-[#17212B] hover:bg-[#DCE6EF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="divide-y divide-[#DCE6EF] border-y border-[#DCE6EF]">
            {visibleFaqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-bold text-[#011936]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#0197F6]' : 'text-[#8794A5]'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-6 text-sm sm:text-base leading-relaxed text-[#17212B]/80">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   CONTACT US PAGE (WITH REAL GOOGLE MAPS INTEGRATION)
   ============================================================================ */
export const ContactPage: React.FC = () => {
  usePageSEO({
    title: 'Contact Us | Meridian Heavy Lifting',
    description:
      'Contact Meridian Heavy Lifting for crane rental enquiries, project site reviews, business hours, phone dispatch, and operations yard location.',
  });

  return (
    <div className="bg-white text-[#17212B]">
      <section className="bg-[#011936] text-white py-16 lg:py-24 blueprint-grid-dark">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#0197F6] mb-3">Contact Our Team</p>
          <h1 className="max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Discuss Your Crane Rental or Heavy Lifting Project.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#DCE6EF]/85">
            Speak directly with our project coordination desk or submit your lifting
            requirements online with site photographs and target dates.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Contact Channels & Live Google Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <div className="border border-[#DCE6EF] p-6 bg-[#F2F5F8]">
                <div className="flex items-center gap-2.5 text-[#0197F6] font-mono text-xs mb-2">
                  <Phone className="h-4 w-4" />
                  <span>Direct Telephone</span>
                </div>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-display text-xl font-extrabold text-[#011936] hover:text-[#D7263D] transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
                <p className="mt-1 text-xs text-[#8794A5]">Tap to call directly on mobile.</p>
              </div>

              <div className="border border-[#DCE6EF] p-6 bg-[#F2F5F8]">
                <div className="flex items-center gap-2.5 text-[#0197F6] font-mono text-xs mb-2">
                  <Mail className="h-4 w-4" />
                  <span>Project Enquiries Email</span>
                </div>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="font-display text-lg font-bold text-[#011936] hover:text-[#0197F6] transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
                <p className="mt-1 text-xs text-[#8794A5]">
                  Send lift drawings, weight specs, or site access photos.
                </p>
              </div>
            </div>

            <div className="border border-[#DCE6EF] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#D7263D] mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-xs text-[#8794A5]">Operations Yard Address</p>
                  <p className="mt-1 text-sm font-semibold text-[#011936]">
                    {COMPANY_INFO.addressLine1}
                  </p>
                  <p className="text-xs text-[#8794A5]">{COMPANY_INFO.addressLine2}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 border-t border-[#DCE6EF] pt-4">
                <Clock className="h-4 w-4 text-[#0197F6] mt-1 shrink-0" />
                <div className="text-sm text-[#17212B]/85 space-y-1">
                  <p className="font-mono text-xs text-[#8794A5]">Business Hours</p>
                  <p className="tabular-nums">{COMPANY_INFO.hoursWeekday}</p>
                  <p className="tabular-nums">{COMPANY_INFO.hoursSaturday}</p>
                  <p className="text-xs text-[#8794A5]">{COMPANY_INFO.hoursSunday}</p>
                </div>
              </div>
            </div>

            {/* Live Google Maps Platform Integration */}
            <div className="space-y-2">
              <p className="font-mono text-xs text-[#8794A5]">
                Operations Yard Map (Interactive Google Maps)
              </p>
              <GoogleMapsLocation />
            </div>
          </div>

          {/* Right Embedded Multi-Step Enquiry Planner */}
          <div className="lg:col-span-7">
            <div className="mb-6">
              <p className="font-mono text-xs text-[#D7263D] mb-2">Submit an Enquiry</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#011936]">
                Project Lifting Requirement Form
              </h2>
            </div>
            <InteractiveEnquiryPlanner compact />
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   REQUEST A QUOTE PAGE
   ============================================================================ */
export const RequestQuotePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  usePageSEO({
    title: 'Request a Crane Rental Quote | Meridian Heavy Lifting',
    description:
      'Submit your lifting requirements, project location, expected date, and optional site photos to request a tailored crane rental quote.',
  });

  return (
    <div className="bg-[#011936]">
      <InteractiveEnquiryPlanner
        defaultService={preselectedService}
        heading="REQUEST A CRANE RENTAL QUOTE."
      />
    </div>
  );
};

/* ============================================================================
   PRIVACY POLICY & TERMS PAGES
   ============================================================================ */
export const LegalPage: React.FC<{ mode: 'privacy' | 'terms' }> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';

  usePageSEO({
    title: isPrivacy
      ? 'Privacy Policy | Meridian Heavy Lifting'
      : 'Terms & Conditions | Meridian Heavy Lifting',
    description: isPrivacy
      ? 'Privacy Policy explaining how Meridian Heavy Lifting handles project enquiry submissions and embedded map services.'
      : 'Website Terms and Conditions for Meridian Heavy Lifting crane rental and heavy lifting enquiries.',
  });

  return (
    <div className="bg-white text-[#17212B]">
      <section className="bg-[#011936] text-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#0197F6] mb-2">Legal Information</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#17212B]/85">
        {isPrivacy ? (
          <>
            <p>
              Meridian Heavy Lifting collects only the contact and project details you
              voluntarily submit through our Project Enquiry Planner, telephone calls, or email
              correspondence so we can assess your lifting requirements and prepare quotations.
            </p>
            <h2 className="text-xl font-bold text-[#011936] pt-2">Use of Project Information</h2>
            <p>
              Uploaded site photographs, approximate load weights, project locations, and
              contact information are used solely to coordinate your crane rental enquiry and
              are not sold to third-party marketing brokers.
            </p>
            <h2 className="text-xl font-bold text-[#011936] pt-2">
              Google Maps Platform Notice
            </h2>
            <p>
              Our Contact Us page integrates Google Maps features to display our operations
              location. Use of Google Maps features is subject to the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0197F6] underline"
              >
                Google Maps/Google Earth Additional Terms of Service
              </a>{' '}
              and the{' '}
              <a
                href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0197F6] underline"
              >
                Google Privacy Policy
              </a>
              .
            </p>
          </>
        ) : (
          <>
            <p>
              Information presented on this website provides a general overview of crane rental
              and heavy lifting services offered by Meridian Heavy Lifting. Submitting an
              online project enquiry does not constitute a binding crane hire contract until
              project scope, site conditions, scheduling, and written quotation terms are
              mutually confirmed.
            </p>
            <h2 className="text-xl font-bold text-[#011936] pt-2">
              Equipment &amp; Project Information
            </h2>
            <p>
              Specific equipment models, lifting capacities, rigging plans, and scheduling
              commitments are confirmed strictly in writing following requirement assessment.
              Sample project layouts displayed on this website are illustrative placeholders
              unless marked as verified case studies.
            </p>
            <h2 className="text-xl font-bold text-[#011936] pt-2">Third-Party Map Services</h2>
            <p>
              Interactive maps on this website are powered by Google Maps Platform and are
              governed by applicable Google Maps End User Terms.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   404 ERROR PAGE
   ============================================================================ */
export const NotFoundPage: React.FC = () => {
  usePageSEO({
    title: 'Page Not Found (404) | Meridian Heavy Lifting',
    description: 'The page you requested could not be found.',
  });

  return (
    <div className="bg-[#011936] text-white blueprint-grid-dark py-28">
      <div className="mx-auto max-w-2xl px-4 text-center space-y-6">
        <p className="font-mono text-sm text-[#0197F6] tabular-nums">ERROR 404</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Page Outside Working Radius.
        </h1>
        <p className="text-base text-[#DCE6EF]/80">
          The page you are looking for may have moved or does not exist. Return to our
          homepage or explore our crane rental services.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            to="/"
            className="bg-[#D7263D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B51D31]"
          >
            Return to Home
          </Link>
          <Link
            to="/services"
            className="border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:border-[#0197F6]"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </div>
  );
};
