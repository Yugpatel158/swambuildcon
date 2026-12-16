import { useEffect, useState } from "react";
import {
  FiDollarSign,
  FiHeadphones,
  FiFileText,
  FiGrid,
  FiClock,
  FiBook,
  FiCheck,
  FiAlertCircle,
  FiSend,
} from "react-icons/fi";
import {
  PARTNER_EXPERIENCE_OPTIONS,
  validatePartnerField,
  validatePartnerForm,
} from "../../../utils/formValidation";

const benefits = [
  {
    id: 1,
    icon: FiDollarSign,
    title: "Attractive Commission",
    description:
      "Earn industry-leading brokerage on every successful booking, paid out on time, every time.",
  },
  {
    id: 2,
    icon: FiHeadphones,
    title: "Dedicated Support Team",
    description:
      "A single point of contact for site visits, documentation, and client queries — so you can focus on closing deals.",
  },
  {
    id: 3,
    icon: FiFileText,
    title: "Marketing Collateral",
    description:
      "Get direct access to digital brochures, walkthrough videos, floor plans, and pricing sheets for every live project.",
  },
  {
    id: 4,
    icon: FiGrid,
    title: "Real-Time Inventory",
    description:
      "Track unit availability, pricing tiers, and offers as they update — no stale information, no double bookings.",
  },
  {
    id: 5,
    icon: FiClock,
    title: "Timely Disbursals",
    description:
      "Transparent brokerage tracking with scheduled disbursals right after every client registration milestone.",
  },
  {
    id: 6,
    icon: FiBook,
    title: "Training & Onboarding",
    description:
      "Project walkthroughs and masterclass sessions to empower your team to pitch with maximum authority.",
  },
];

const steps = [
  {
    id: 1,
    label: "01",
    title: "Register",
    desc: "Fill in the partner application form below with your credentials and RERA registration details.",
  },
  {
    id: 2,
    label: "02",
    title: "Verification",
    desc: "Our partner relations desk reviews your documents and activates your verified channel partner account.",
  },
  {
    id: 3,
    label: "03",
    title: "Access Kit",
    desc: "Receive comprehensive brochures, master plans, pricing slabs, and marketing collaterals instantly.",
  },
  {
    id: 4,
    label: "04",
    title: "Grow & Earn",
    desc: "Begin introducing qualified homebuyers and enjoy prompt, industry-best payouts on all closures.",
  },
];

const INITIAL_PARTNER_FORM = {
  name: "",
  firmName: "",
  email: "",
  phone: "",
  reraNumber: "",
  city: "Ahmedabad",
  experience: "",
  message: "",
};

const getPartnerInputClasses = (hasError) =>
  `w-full px-4 py-3 rounded-xl bg-navy-950 border text-white placeholder-slate-500 focus:outline-none focus:ring-1 text-sm transition-colors ${
    hasError
      ? "border-rose-400/80 focus:border-rose-400 focus:ring-rose-400/30"
      : "border-navy-700/80 focus:border-gold-400 focus:ring-gold-400"
  }`;

const ChannelPartnerPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState(INITIAL_PARTNER_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name] || errors[name]) {
      const error = validatePartnerField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleFieldBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validatePartnerField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { errors: validationErrors, isValid } = validatePartnerForm(formData);
    setTouched({
      name: true,
      firmName: true,
      email: true,
      phone: true,
      reraNumber: true,
      city: true,
      experience: true,
      message: true,
    });
    setErrors(validationErrors);

    if (!isValid) {
      const firstInvalid = Object.keys(validationErrors)[0];
      const el = e.currentTarget.elements.namedItem(firstInvalid);
      if (el && typeof el.focus === "function") el.focus();
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData(INITIAL_PARTNER_FORM);
      setErrors({});
      setTouched({});
    }, 4000);
  };

  return (
    <div className="bg-navy-950 min-h-screen pt-20 sm:pt-28 pb-16 sm:pb-24 text-white">
      {/* Hero Header */}
      <section className="relative py-12 sm:py-20 lg:py-24 bg-gradient-to-b from-navy-900 to-navy-950 border-b border-navy-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            data-aos="fade-up"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3"
          >
            <span className="w-6 h-[2px] bg-gold-400" />
            STRATEGIC ALLIANCE
            <span className="w-6 h-[2px] bg-gold-400" />
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="150"
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight mb-4"
          >
            Grow Your Business With{" "}
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400">
              SWAM Buildcon
            </span>
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="250"
            className="text-slate-300 font-light text-base sm:text-lg max-w-2xl mx-auto"
          >
            Partner with one of Ahmedabad's most trusted real estate developers. Access premium
            inventory, best-in-class brokerages, and dedicated sales support.
          </p>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3">
            <span className="w-6 h-[2px] bg-gold-400" />
            PARTNER ADVANTAGES
            <span className="w-6 h-[2px] bg-gold-400" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white">
            Why Top Brokers &amp; Agencies Choose SWAM
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={b.id}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                className="group p-6 sm:p-8 rounded-2xl bg-navy-900/80 border border-navy-800 hover:border-gold-500/40 shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold-300 transition-colors">
                  {b.title}
                </h3>
                <p className="text-slate-300 font-light text-sm leading-relaxed">
                  {b.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="py-20 bg-navy-900/40 border-y border-navy-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3">
              <span className="w-6 h-[2px] bg-gold-400" />
              ONBOARDING PATHWAY
              <span className="w-6 h-[2px] bg-gold-400" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-white">
              How The Partnership Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div
                key={s.id}
                data-aos="fade-up"
                data-aos-delay={i * 150}
                className="p-6 rounded-2xl bg-navy-900/90 border border-navy-800 relative flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-mono font-bold text-gold-400 block mb-4">
                    {s.label}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-slate-300 text-sm font-light leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20" id="register-form">
        <div
          data-aos="fade-up"
          className="rounded-3xl bg-navy-900/90 border border-gold-500/30 p-5 sm:p-8 lg:p-12 shadow-2xl relative overflow-hidden"
        >
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-gold-400 font-semibold uppercase tracking-widest text-xs">
              BECOME AN OFFICIAL CHANNEL PARTNER
            </span>
            <h2 className="text-3xl font-bold text-white mt-2">Partner Registration Form</h2>
            <p className="text-slate-300 font-light text-sm mt-2">
              Submit your firm's details below to connect directly with our partnership desk.
            </p>
          </div>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-navy-950 border border-gold-500/50 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center mx-auto text-2xl">
                <FiCheck />
              </div>
              <h3 className="text-2xl font-bold text-white">Application Received!</h3>
              <p className="text-slate-300 text-sm max-w-md mx-auto">
                Thank you for applying to partner with SWAM Buildcon. Our channel relations manager
                will reach out within 24 business hours to finalize your registration.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="partner-name" className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="partner-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "partner-name-error" : undefined}
                    placeholder="Enter your name"
                    className={getPartnerInputClasses(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p id="partner-name-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                      <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="partner-firm" className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    Firm / Real Estate Agency Name *
                  </label>
                  <input
                    id="partner-firm"
                    name="firmName"
                    type="text"
                    required
                    value={formData.firmName}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    aria-invalid={Boolean(errors.firmName)}
                    aria-describedby={errors.firmName ? "partner-firm-error" : undefined}
                    placeholder="e.g. Apex Realty"
                    className={getPartnerInputClasses(Boolean(errors.firmName))}
                  />
                  {errors.firmName && (
                    <p id="partner-firm-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                      <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.firmName}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="partner-email" className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="partner-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "partner-email-error" : undefined}
                    placeholder="name@agency.com"
                    className={getPartnerInputClasses(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p id="partner-email-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                      <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="partner-phone" className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="partner-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "partner-phone-error" : undefined}
                    placeholder="+91 98765 43210"
                    className={getPartnerInputClasses(Boolean(errors.phone))}
                  />
                  {errors.phone && (
                    <p id="partner-phone-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                      <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="partner-rera" className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    RERA Number *
                  </label>
                  <input
                    id="partner-rera"
                    name="reraNumber"
                    type="text"
                    required
                    value={formData.reraNumber}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    aria-invalid={Boolean(errors.reraNumber)}
                    aria-describedby={errors.reraNumber ? "partner-rera-error" : undefined}
                    placeholder="PR/GJ/..."
                    className={getPartnerInputClasses(Boolean(errors.reraNumber))}
                  />
                  {errors.reraNumber && (
                    <p id="partner-rera-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                      <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.reraNumber}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="partner-city" className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    City / Operating Region *
                  </label>
                  <input
                    id="partner-city"
                    name="city"
                    type="text"
                    required
                    value={formData.city}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? "partner-city-error" : undefined}
                    placeholder="Ahmedabad"
                    className={getPartnerInputClasses(Boolean(errors.city))}
                  />
                  {errors.city && (
                    <p id="partner-city-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                      <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.city}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="partner-experience" className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                    Experience in Realty *
                  </label>
                  <select
                    id="partner-experience"
                    name="experience"
                    required
                    value={formData.experience}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    aria-invalid={Boolean(errors.experience)}
                    aria-describedby={errors.experience ? "partner-experience-error" : undefined}
                    className={getPartnerInputClasses(Boolean(errors.experience))}
                  >
                    <option value="">Select experience</option>
                    {PARTNER_EXPERIENCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.experience && (
                    <p id="partner-experience-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                      <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.experience}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="partner-message" className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                  <span>Additional Notes / Client Portfolio</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium tracking-wider bg-navy-850 border border-navy-700/80 text-slate-400">
                    Optional
                  </span>
                </label>
                <textarea
                  id="partner-message"
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleFieldChange}
                  onBlur={handleFieldBlur}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "partner-message-error" : undefined}
                  placeholder="Share details about your primary buyer network or preferred project types..."
                  className={getPartnerInputClasses(Boolean(errors.message))}
                />
                {errors.message && (
                  <p id="partner-message-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                    <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="swam-btn-primary w-full py-4 px-6 rounded-full text-xs sm:text-[13px]"
              >
                <FiSend className="w-4 h-4 text-navy-950" />
                <span>Submit Partner Application</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default ChannelPartnerPage;
