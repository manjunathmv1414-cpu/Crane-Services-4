import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Upload,
  X,
} from 'lucide-react';
import { SERVICES } from '../data/siteData';

interface EnquiryFormState {
  service: string;
  materialType: string;
  liftingRequirements: string;
  location: string;
  expectedDate: string;
  name: string;
  companyName: string;
  phone: string;
  email: string;
  additionalDetails: string;
  consent: boolean;
}

interface InteractiveEnquiryPlannerProps {
  defaultService?: string;
  heading?: string;
  compact?: boolean;
}

const STEPS = [
  { id: 1, title: 'Lifting Scope' },
  { id: 2, title: 'Site & Schedule' },
  { id: 3, title: 'Contact & Submit' },
];

export const InteractiveEnquiryPlanner: React.FC<InteractiveEnquiryPlannerProps> = ({
  defaultService = '',
  heading = "LET'S UNDERSTAND YOUR LIFTING REQUIREMENT.",
  compact = false,
}) => {
  const [step, setStep] = useState<number>(1);
  const [form, setForm] = useState<EnquiryFormState>({
    service: defaultService || SERVICES[0].title,
    materialType: '',
    liftingRequirements: '',
    location: '',
    expectedDate: '',
    name: '',
    companyName: '',
    phone: '',
    email: '',
    additionalDetails: '',
    consent: false,
  });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const updateField = <K extends keyof EnquiryFormState>(
    key: K,
    value: EnquiryFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (!form.service.trim()) {
        nextErrors.service = 'Please select the lifting service you require.';
      }
      if (!form.materialType.trim()) {
        nextErrors.materialType = 'Please describe the material or machinery to be lifted.';
      }
    }

    if (targetStep === 2) {
      if (!form.location.trim()) {
        nextErrors.location = 'Please provide the project city or site location.';
      }
      if (!form.expectedDate.trim()) {
        nextErrors.expectedDate = 'Please select or estimate an expected project date.';
      }
    }

    if (targetStep === 3) {
      if (!form.name.trim()) {
        nextErrors.name = 'Please enter your full name.';
      }
      if (!form.companyName.trim()) {
        nextErrors.companyName = 'Please enter your company or organisation name.';
      }
      if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
        nextErrors.phone = 'Please enter a valid contact phone number.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = 'Please enter a valid business email address.';
      }
      if (!form.consent) {
        nextErrors.consent = 'Please confirm privacy consent so we can respond to your enquiry.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(3, prev + 1));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    if (selected.length > 0) {
      setFiles((prev) => [...prev, ...selected].slice(0, 5));
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;
    const reference = `MHL-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(reference);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setStep(1);
    setFiles([]);
    setErrors({});
    setForm({
      service: defaultService || SERVICES[0].title,
      materialType: '',
      liftingRequirements: '',
      location: '',
      expectedDate: '',
      name: '',
      companyName: '',
      phone: '',
      email: '',
      additionalDetails: '',
      consent: false,
    });
  };

  return (
    <div className={compact ? '' : 'bg-[#011936] text-white py-20 lg:py-28'}>
      <div className={compact ? '' : 'mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8'}>
        <div
          className={`grid grid-cols-1 gap-10 ${
            compact ? '' : 'lg:grid-cols-12 items-start'
          }`}
        >
          {/* Left Context Column (Full Mode) */}
          {!compact && (
            <div className="lg:col-span-5 space-y-6 lg:pr-8">
              <p className="font-mono text-xs font-medium tracking-wider text-[#0197F6]">
                Project Enquiry Planner
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.1]">
                {heading}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#DCE6EF]/80">
                Share the fundamentals of your lift — what needs moving, where the site is
                located, and your target timeframe. Our team reviews every requirement to
                discuss appropriate crane rental support.
              </p>

              <div className="border-t border-white/15 pt-6 space-y-4">
                <p className="font-mono text-xs text-[#8794A5]">
                  What Happens Next
                </p>
                <ol className="space-y-3 text-sm text-[#DCE6EF]">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#0197F6] tabular-nums mt-0.5">01</span>
                    <span>Our coordination desk reviews your lifting details and any attached site photos.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#0197F6] tabular-nums mt-0.5">02</span>
                    <span>We contact you to clarify access, reach, ground conditions, or scheduling needs.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#0197F6] tabular-nums mt-0.5">03</span>
                    <span>You receive a clear project-aligned crane rental proposal for review.</span>
                  </li>
                </ol>
              </div>
            </div>
          )}

          {/* Right Interactive Multi-Step Planner Card */}
          <div
            className={`${
              compact ? 'w-full' : 'lg:col-span-7'
            } bg-white text-[#17212B] border border-[#DCE6EF] p-6 sm:p-8 lg:p-10`}
          >
            {submittedRef ? (
              <div className="py-6 space-y-6" role="status" aria-live="polite">
                <div className="flex items-center gap-3 text-[#011936]">
                  <CheckCircle2 className="h-8 w-8 text-[#0197F6] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs text-[#0197F6] tabular-nums">
                      Enquiry Reference · {submittedRef}
                    </p>
                    <h3 className="text-2xl font-extrabold tracking-tight text-[#011936]">
                      Project Enquiry Received
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/80">
                  Thank you, <span className="font-semibold text-[#011936]">{form.name}</span>. Your
                  lifting requirement for{' '}
                  <span className="font-semibold text-[#011936]">{form.service}</span> at{' '}
                  <span className="font-semibold text-[#011936]">{form.location}</span> has been
                  logged for review by our project coordination team.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F2F5F8] p-5 border border-[#DCE6EF] text-xs sm:text-sm">
                  <div>
                    <p className="font-mono text-[11px] text-[#8794A5]">Company</p>
                    <p className="font-semibold text-[#011936] mt-0.5">{form.companyName}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-[#8794A5]">Expected Date</p>
                    <p className="font-semibold text-[#011936] mt-0.5 tabular-nums">{form.expectedDate}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-[#8794A5]">Material / Machinery</p>
                    <p className="font-semibold text-[#011936] mt-0.5">{form.materialType}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-[#8794A5]">Attachments</p>
                    <p className="font-semibold text-[#011936] mt-0.5 tabular-nums">
                      {files.length > 0 ? `${files.length} file(s) attached` : 'None attached'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 bg-[#011936] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#082447] transition-colors cursor-pointer"
                >
                  Submit Another Requirement
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Top Progress Bar */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    {STEPS.map((item) => {
                      const active = step === item.id;
                      const complete = step > item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            if (item.id < step) setStep(item.id);
                          }}
                          className={`flex items-center gap-2 text-left transition-colors ${
                            item.id < step ? 'cursor-pointer' : 'cursor-default'
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 items-center justify-center font-mono text-xs font-semibold tabular-nums transition-colors ${
                              active
                                ? 'bg-[#0197F6] text-white'
                                : complete
                                  ? 'bg-[#011936] text-white'
                                  : 'bg-[#F2F5F8] text-[#8794A5] border border-[#DCE6EF]'
                            }`}
                          >
                            0{item.id}
                          </span>
                          <span
                            className={`hidden sm:inline text-xs font-semibold ${
                              active || complete ? 'text-[#011936]' : 'text-[#8794A5]'
                            }`}
                          >
                            {item.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="h-1 w-full bg-[#F2F5F8] overflow-hidden">
                    <div
                      className="h-full bg-[#0197F6] transition-transform duration-300 origin-left"
                      style={{ transform: `scaleX(${step / 3})` }}
                    />
                  </div>
                </div>

                {/* Step 1: Service & Load */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="block text-sm font-semibold text-[#011936] mb-2"
                      >
                        What service do you require? <span className="text-[#D7263D]">*</span>
                      </label>
                      <select
                        id="enquiry-service"
                        value={form.service}
                        onChange={(e) => updateField('service', e.target.value)}
                        className="w-full border border-[#DCE6EF] bg-[#F2F5F8]/60 px-4 py-3 text-sm text-[#17212B] focus:border-[#0197F6] focus:bg-white focus:outline-none"
                      >
                        {SERVICES.map((svc) => (
                          <option key={svc.slug} value={svc.title}>
                            {svc.number}. {svc.title}
                          </option>
                        ))}
                        <option value="General Crane Rental & Heavy Lifting Consultation">
                          General Crane Rental &amp; Heavy Lifting Consultation
                        </option>
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#D7263D]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {errors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-material"
                        className="block text-sm font-semibold text-[#011936] mb-2"
                      >
                        What type of material or machinery needs lifting?{' '}
                        <span className="text-[#D7263D]">*</span>
                      </label>
                      <input
                        id="enquiry-material"
                        type="text"
                        value={form.materialType}
                        onChange={(e) => updateField('materialType', e.target.value)}
                        placeholder="e.g. Precast concrete panels, CNC machining centre, structural steel beams"
                        className="w-full border border-[#DCE6EF] bg-[#F2F5F8]/60 px-4 py-3 text-sm text-[#17212B] placeholder:text-[#8794A5] focus:border-[#0197F6] focus:bg-white focus:outline-none"
                      />
                      {errors.materialType && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#D7263D]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {errors.materialType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-requirements"
                        className="block text-sm font-semibold text-[#011936] mb-2"
                      >
                        What are your approximate lifting requirements?
                      </label>
                      <textarea
                        id="enquiry-requirements"
                        rows={3}
                        value={form.liftingRequirements}
                        onChange={(e) => updateField('liftingRequirements', e.target.value)}
                        placeholder="Share approximate load weight, dimensions, required lift height, horizontal reach, or indoor clearance constraints if known."
                        className="w-full border border-[#DCE6EF] bg-[#F2F5F8]/60 px-4 py-3 text-sm text-[#17212B] placeholder:text-[#8794A5] focus:border-[#0197F6] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Location, Date & File Upload */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="enquiry-location"
                          className="block text-sm font-semibold text-[#011936] mb-2"
                        >
                          Where is the project located? <span className="text-[#D7263D]">*</span>
                        </label>
                        <input
                          id="enquiry-location"
                          type="text"
                          value={form.location}
                          onChange={(e) => updateField('location', e.target.value)}
                          placeholder="City, industrial park, or site address"
                          className="w-full border border-[#DCE6EF] bg-[#F2F5F8]/60 px-4 py-3 text-sm text-[#17212B] placeholder:text-[#8794A5] focus:border-[#0197F6] focus:bg-white focus:outline-none"
                        />
                        {errors.location && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#D7263D]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {errors.location}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-date"
                          className="block text-sm font-semibold text-[#011936] mb-2"
                        >
                          What is your expected project date?{' '}
                          <span className="text-[#D7263D]">*</span>
                        </label>
                        <input
                          id="enquiry-date"
                          type="date"
                          value={form.expectedDate}
                          onChange={(e) => updateField('expectedDate', e.target.value)}
                          className="w-full border border-[#DCE6EF] bg-[#F2F5F8]/60 px-4 py-3 text-sm text-[#17212B] tabular-nums focus:border-[#0197F6] focus:bg-white focus:outline-none"
                        />
                        {errors.expectedDate && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#D7263D]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {errors.expectedDate}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#011936] mb-2">
                        Upload Site Photos, Equipment Images, or Project Documents (Optional)
                      </label>
                      <div className="border border-dashed border-[#8794A5]/60 bg-[#F2F5F8]/70 p-6 text-center">
                        <Upload
                          className="mx-auto h-6 w-6 text-[#0197F6] mb-2"
                          aria-hidden="true"
                        />
                        <p className="text-xs sm:text-sm text-[#17212B]/80 mb-3">
                          Attach up to 5 files (JPG, PNG, PDF, DWG) showing site access or equipment specs.
                        </p>
                        <input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          accept=".jpg,.jpeg,.png,.webp,.pdf,.dwg"
                          onChange={handleFileChange}
                          className="sr-only"
                          id="enquiry-file-upload"
                        />
                        <label
                          htmlFor="enquiry-file-upload"
                          className="inline-flex items-center justify-center border border-[#011936] bg-white px-4 py-2 text-xs font-semibold text-[#011936] hover:bg-[#011936] hover:text-white transition-colors cursor-pointer"
                        >
                          Select Files
                        </label>
                      </div>

                      {files.length > 0 && (
                        <ul className="mt-3 space-y-2">
                          {files.map((file, idx) => (
                            <li
                              key={`${file.name}-${idx}`}
                              className="flex items-center justify-between border border-[#DCE6EF] bg-white px-3 py-2 text-xs"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <FileText className="h-4 w-4 text-[#0197F6] shrink-0" />
                                <span className="truncate font-medium text-[#011936]">
                                  {file.name}
                                </span>
                                <span className="font-mono text-[#8794A5] shrink-0 tabular-nums">
                                  {(file.size / 1024).toFixed(0)} KB
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFile(idx)}
                                aria-label={`Remove ${file.name}`}
                                className="ml-2 p-1 text-[#8794A5] hover:text-[#D7263D] cursor-pointer"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 3: Contact Info & Privacy Consent */}
                {step === 3 && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block text-sm font-semibold text-[#011936] mb-1.5"
                        >
                          Name <span className="text-[#D7263D]">*</span>
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          placeholder="Your full name"
                          className="w-full border border-[#DCE6EF] bg-[#F2F5F8]/60 px-4 py-2.5 text-sm text-[#17212B] focus:border-[#0197F6] focus:bg-white focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-[#D7263D]">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-company"
                          className="block text-sm font-semibold text-[#011936] mb-1.5"
                        >
                          Company Name <span className="text-[#D7263D]">*</span>
                        </label>
                        <input
                          id="enquiry-company"
                          type="text"
                          value={form.companyName}
                          onChange={(e) => updateField('companyName', e.target.value)}
                          placeholder="Company or contractor name"
                          className="w-full border border-[#DCE6EF] bg-[#F2F5F8]/60 px-4 py-2.5 text-sm text-[#17212B] focus:border-[#0197F6] focus:bg-white focus:outline-none"
                        />
                        {errors.companyName && (
                          <p className="mt-1 text-xs text-[#D7263D]">{errors.companyName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-sm font-semibold text-[#011936] mb-1.5"
                        >
                          Phone Number <span className="text-[#D7263D]">*</span>
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          placeholder="+1 (000) 000-0000"
                          className="w-full border border-[#DCE6EF] bg-[#F2F5F8]/60 px-4 py-2.5 text-sm text-[#17212B] tabular-nums focus:border-[#0197F6] focus:bg-white focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-[#D7263D]">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="block text-sm font-semibold text-[#011936] mb-1.5"
                        >
                          Email Address <span className="text-[#D7263D]">*</span>
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="name@company.com"
                          className="w-full border border-[#DCE6EF] bg-[#F2F5F8]/60 px-4 py-2.5 text-sm text-[#17212B] focus:border-[#0197F6] focus:bg-white focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-[#D7263D]">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-notes"
                        className="block text-sm font-semibold text-[#011936] mb-1.5"
                      >
                        Additional Project Details
                      </label>
                      <textarea
                        id="enquiry-notes"
                        rows={3}
                        value={form.additionalDetails}
                        onChange={(e) => updateField('additionalDetails', e.target.value)}
                        placeholder="Any scheduling windows, site induction needs, or coordination notes."
                        className="w-full border border-[#DCE6EF] bg-[#F2F5F8]/60 px-4 py-2.5 text-sm text-[#17212B] focus:border-[#0197F6] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => updateField('consent', e.target.checked)}
                          className="mt-1 h-4 w-4 accent-[#0197F6]"
                        />
                        <span className="text-xs leading-relaxed text-[#17212B]/80">
                          I agree to Meridian Heavy Lifting reviewing these project details to
                          respond to my crane rental enquiry in accordance with the Privacy Policy.
                        </span>
                      </label>
                      {errors.consent && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#D7263D]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {errors.consent}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Navigation & Submit Footer */}
                <div className="mt-8 flex items-center justify-between border-t border-[#DCE6EF] pt-6">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((prev) => prev - 1)}
                      className="inline-flex items-center gap-2 border border-[#DCE6EF] px-4 py-2.5 text-sm font-semibold text-[#011936] hover:border-[#011936] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <span className="font-mono text-xs text-[#8794A5] tabular-nums">
                      Step 0{step} of 03
                    </span>
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 bg-[#011936] px-6 py-3 text-sm font-semibold text-white hover:bg-[#082447] transition-colors cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-[#D7263D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B51D31] transition-colors cursor-pointer"
                    >
                      <span>Submit Project Enquiry</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
