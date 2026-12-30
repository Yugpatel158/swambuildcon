import { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiMail, FiPhone } from "react-icons/fi";
import CommonHeader from "../CommonHeader/CommonHeader";
import Field from "../../Common/Luxe/Field";
import { MaskHeading, ParallaxMedia, Reveal, RevealGroup, RevealItem } from "../../Common/Luxe/Luxe";
import { EASE } from "../../Common/Luxe/ease";
import {
  PARTNER_EXPERIENCE_OPTIONS,
  validatePartnerField,
  validatePartnerForm,
} from "../../../utils/formValidation";

const benefits = [
  { title: "Attractive commission", description: "Industry-leading brokerage on every successful booking, paid on time, every time." },
  { title: "A dedicated desk", description: "One point of contact for site visits, documentation and client queries, so you can focus on closing." },
  { title: "Marketing collateral", description: "Brochures, walkthrough films, floor plans and pricing sheets for every live project." },
  { title: "Real-time inventory", description: "Unit availability, pricing tiers and offers as they change. No stale information, no double bookings." },
  { title: "Timely disbursals", description: "Transparent brokerage tracking with scheduled payouts after every registration milestone." },
  { title: "Training & onboarding", description: "Project walkthroughs and masterclasses that help your team present with authority." },
];

const steps = [
  { title: "Register", desc: "Share your credentials and RERA registration through the application below." },
  { title: "Verification", desc: "Our partner relations desk reviews your documents and activates your account." },
  { title: "Access kit", desc: "Receive brochures, master plans, pricing slabs and marketing material." },
  { title: "Grow & earn", desc: "Introduce qualified homebuyers and enjoy prompt payouts on every closure." },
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

const pad = (n) => String(n).padStart(2, "0");

const ChannelPartnerPage = () => {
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

  const field = (name) => ({
    name,
    value: formData[name],
    onChange: handleFieldChange,
    onBlur: handleFieldBlur,
    error: errors[name],
  });

  return (
    <>
      <CommonHeader
        title="Grow your business with"
        accent="SWAM Buildcon"
        intro="Partner with one of Ahmedabad's most trusted developers: premium inventory, best-in-class brokerage and a dedicated sales desk."
        backgroundImage="/Img/Shypram HightsDHRUVIN SIR_page-0004.jpg"
        pageName="Channel partners"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Channel Partner", path: "/partner" },
        ]}
      />

      {/* Advantages */}
      <section className="lx-section lx-glow" style={{ "--glow-x": "12%", "--glow-y": "30%" }}>
        <div className="lx-container partner-advantages">
          <div className="lx-heading partner-advantages-head">
            <Reveal className="swam-eyebrow" y={12}>
              <span className="swam-eyebrow-rule" />
              Partner advantages
            </Reveal>
            <MaskHeading as="h2" className="lx-h lx-h-md" lines={["Why leading agencies"]} accent="choose SWAM" />
            <Reveal as="p" className="lx-lead" delay={0.15}>
              Two decades of delivered landmarks, and a partnership model built on clarity, speed and respect for your
              clients.
            </Reveal>
            <Reveal delay={0.25}>
              <a href="#register-form" className="lx-link">
                <span>Apply to partner</span>
                <span className="lx-link-icon"><FiArrowRight className="w-4 h-4" /></span>
              </a>
            </Reveal>
          </div>

          <RevealGroup as="ol" className="partner-benefits" stagger={0.08}>
            {benefits.map((b, i) => (
              <RevealItem as="li" key={b.title} className="partner-benefit">
                <span className="lx-num">{pad(i + 1)}</span>
                <h3 className="partner-benefit-title">{b.title}</h3>
                <p className="lx-body">{b.description}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Process */}
      <section className="lx-section lx-section-deep">
        <div className="lx-container">
          <div className="lx-heading lx-heading-center partner-steps-head">
            <Reveal className="swam-eyebrow" y={12}>
              <span className="swam-eyebrow-rule" />
              Onboarding pathway
              <span className="swam-eyebrow-rule" />
            </Reveal>
            <MaskHeading as="h2" className="lx-h lx-h-md" lines={["How the partnership"]} accent="unfolds" />
          </div>
          <RevealGroup as="ol" className="partner-steps" stagger={0.14}>
            {steps.map((s, i) => (
              <RevealItem as="li" key={s.title} className="partner-step">
                <span className="lx-num partner-step-num">{pad(i + 1)}</span>
                <h3 className="partner-benefit-title">{s.title}</h3>
                <p className="lx-body">{s.desc}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Application */}
      <section className="lx-section" id="register-form">
        <div className="lx-container partner-apply">
          <div className="partner-apply-aside">
            <div className="lx-heading">
              <Reveal className="swam-eyebrow" y={12}>
                <span className="swam-eyebrow-rule" />
                Become a partner
              </Reveal>
              <MaskHeading as="h2" className="lx-h lx-h-md" lines={["Partner"]} accent="application" />
              <Reveal as="p" className="lx-lead" delay={0.15}>
                Share your firm&apos;s details and our partnership desk will be in touch within one business day.
              </Reveal>
            </div>
            <ParallaxMedia
              src="/Img/Shypram HightsDHRUVIN SIR_page-0010.jpg"
              alt="Shypram Hights balcony view"
              className="partner-apply-media"
            />
            <Reveal className="partner-contact" delay={0.1}>
              <a href="tel:+917927592000"><FiPhone className="w-4 h-4" /><span>+91 79 2759 2000</span></a>
              <a href="mailto:info@swambuildcon.com"><FiMail className="w-4 h-4" /><span>info@swambuildcon.com</span></a>
            </Reveal>
          </div>

          <Reveal className="partner-form lx-glass" delay={0.15}>
            <AnimatePresence mode="wait" initial={false}>
              {submitted ? (
                <Motion.div
                  key="done"
                  className="form-done"
                  role="status"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <span className="form-done-mark"><FiCheck className="w-6 h-6" /></span>
                  <h3 className="lx-h lx-h-sm">Application received</h3>
                  <p className="lx-body">
                    Thank you for applying to partner with SWAM Buildcon. Our channel relations manager will reach out
                    within one business day to complete your registration.
                  </p>
                </Motion.div>
              ) : (
                <Motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="lx-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <div className="lx-form-row">
                    <Field id="partner-name" label="Full name" type="text" required placeholder="Your name" autoComplete="name" {...field("name")} />
                    <Field id="partner-firm" label="Firm / agency" type="text" required placeholder="e.g. Apex Realty" autoComplete="organization" {...field("firmName")} />
                  </div>
                  <div className="lx-form-row">
                    <Field id="partner-email" label="Email" type="email" required placeholder="name@agency.com" autoComplete="email" {...field("email")} />
                    <Field id="partner-phone" label="Phone / WhatsApp" type="tel" required placeholder="+91 98765 43210" autoComplete="tel" {...field("phone")} />
                  </div>
                  <div className="lx-form-row lx-form-row-3">
                    <Field id="partner-rera" label="RERA number" type="text" required placeholder="PR/GJ/..." {...field("reraNumber")} />
                    <Field id="partner-city" label="City / region" type="text" required placeholder="Ahmedabad" autoComplete="address-level2" {...field("city")} />
                    <Field id="partner-experience" label="Experience" as="select" required {...field("experience")}>
                      <option value="">Select</option>
                      {PARTNER_EXPERIENCE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </Field>
                  </div>
                  <Field
                    id="partner-message"
                    label="Notes / client portfolio"
                    as="textarea"
                    rows={3}
                    optional
                    placeholder="Your buyer network or preferred project types"
                    {...field("message")}
                  />
                  <button type="submit" className="swam-btn-primary w-full py-4 px-6 rounded-full text-xs">
                    <span>Submit application</span>
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </Motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default ChannelPartnerPage;
