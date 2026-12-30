import React, { useEffect, useState } from "react";
import CommonHeader from "../CommonHeader/CommonHeader";
import "./ContactUs.css";
import { MdDirections } from "react-icons/md";
import { FiArrowUpRight } from "react-icons/fi";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
  FaCheckCircle,
  FaSpinner,
  FaExclamationCircle,
} from "react-icons/fa";
import {
  validateContactField,
  validateContactForm,
} from "../../../utils/formValidation";

const OFFICE_ADDRESS = "Survey No. 61, Signet, Opp. Khodiyar Temple, Kaligam Road, New Ranip, Ahmedabad - 382470";
const MAP_QUERY = encodeURIComponent("Survey No. 61, Signet, Opp. Khodiyar Temple, Kaligam Road, New Ranip, Ahmedabad, Gujarat 382470");
const MAP_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&z=16&output=embed`;
const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const getFieldClasses = (hasError) =>
  `w-full px-4 py-3 rounded-xl bg-navy-950 border text-white placeholder-slate-500 focus:outline-none focus:ring-1 text-sm transition-colors ${
    hasError
      ? "border-rose-400/80 focus:border-rose-400 focus:ring-rose-400/30"
      : "border-navy-700/80 focus:border-gold-400 focus:ring-gold-400"
  }`;

const ContactUs = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (touched[name] || errors[name]) {
      const error = validateContactField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateContactField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { errors: validationErrors, isValid } = validateContactForm(formData);
    setTouched({
      name: true,
      email: true,
      phone: true,
      subject: true,
      message: true,
    });
    setErrors(validationErrors);

    if (!isValid) {
      const firstInvalid = Object.keys(validationErrors)[0];
      const el = e.currentTarget.elements.namedItem(firstInvalid);
      if (el && typeof el.focus === "function") el.focus();
      return;
    }

    setStatus("submitting");

    setTimeout(() => {
      setStatus("success");
      setFormData(INITIAL_FORM);
      setErrors({});
      setTouched({});
      setTimeout(() => setStatus("idle"), 5000);
    }, 1200);
  };

  return (
    <div className="bg-navy-950 min-h-screen text-white overflow-x-clip">
      <CommonHeader
        title="Get In Touch With SWAM Buildcon"
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
        pageName="CONTACT US"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
        <div className="swam-eyebrow mb-8 sm:mb-10" data-aos="fade-up">
          <span className="swam-eyebrow-rule" />
          DIRECT COMMUNICATION
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5" data-aos="fade-right">
            <div className="h-full flex flex-col gap-5">
              {/* Address */}
              <div className="lg:flex-1 flex items-center gap-3.5 sm:gap-5 p-4 sm:p-6 rounded-2xl bg-navy-900/80 border border-navy-800">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                  <FaMapMarkerAlt className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white mb-1">Corporate Office</h3>
                  <p className="text-slate-300 text-sm font-light leading-relaxed break-words">
                    {OFFICE_ADDRESS}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="lg:flex-1 flex items-center gap-3.5 sm:gap-5 p-4 sm:p-6 rounded-2xl bg-navy-900/80 border border-navy-800">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                  <FaPhoneAlt className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white mb-1">Phone &amp; Direct Desk</h3>
                  <p className="text-slate-300 text-sm font-light">
                    <a href="tel:+917927592000" className="hover:text-gold-300 transition-colors block">
                      +91 79 2759 2000
                    </a>
                    <a href="tel:+919825012345" className="hover:text-gold-300 transition-colors block">
                      +91 98250 12345
                    </a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="lg:flex-1 flex items-center gap-3.5 sm:gap-5 p-4 sm:p-6 rounded-2xl bg-navy-900/80 border border-navy-800">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                  <FaEnvelope className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white mb-1">Email Queries</h3>
                  <p className="text-slate-300 text-sm font-light break-all">
                    <a href="mailto:info@swambuildcon.com" className="hover:text-gold-300 transition-colors block">
                      info@swambuildcon.com
                    </a>
                    <a href="mailto:sales@swambuildcon.com" className="hover:text-gold-300 transition-colors block">
                      sales@swambuildcon.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="lg:flex-1 flex items-center gap-3.5 sm:gap-5 p-4 sm:p-6 rounded-2xl bg-navy-900/80 border border-navy-800">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                  <FaClock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white mb-1">Office Hours</h3>
                  <p className="text-slate-300 text-sm font-light">
                    Monday – Saturday: 9:30 AM – 7:00 PM <br />
                    Sunday: By Prior Appointment
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7" data-aos="fade-left">
            <div className="h-full p-5 sm:p-8 lg:p-12 rounded-3xl bg-navy-900/90 border border-gold-500/30 shadow-2xl relative">
              <div className="mb-8">
                <span className="text-xs uppercase tracking-widest font-semibold text-gold-400 block mb-2">
                  ONLINE ENQUIRY
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">Send Us A Message</h3>
              </div>

              {status === "success" ? (
                <div className="p-8 rounded-2xl bg-navy-950 border border-gold-500/40 text-center space-y-3">
                  <FaCheckCircle className="text-gold-400 text-4xl mx-auto mb-2" />
                  <h4 className="text-xl font-bold text-white">Message Dispatched Successfully!</h4>
                  <p className="text-slate-300 text-sm">
                    Thank you for contacting SWAM Buildcon. Our executive team will get in touch with you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                        Your Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        placeholder="John Doe"
                        className={getFieldClasses(Boolean(errors.name))}
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                          <FaExclamationCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        placeholder="john@example.com"
                        className={getFieldClasses(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                          <FaExclamationCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                        placeholder="+91 98765 43210"
                        className={getFieldClasses(Boolean(errors.phone))}
                      />
                      {errors.phone && (
                        <p id="contact-phone-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                          <FaExclamationCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                        Project Interest / Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                        placeholder="e.g. Signet 3 BHK Enquiry"
                        className={getFieldClasses(Boolean(errors.subject))}
                      />
                      {errors.subject && (
                        <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                          <FaExclamationCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-slate-300 mb-2">
                      <span>Your Message</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium tracking-wider bg-navy-850 border border-navy-700/80 text-slate-400">
                        Optional
                      </span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      placeholder="Please let us know your requirements, preferred unit size, or site visit timing..."
                      className={getFieldClasses(Boolean(errors.message))}
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                        <FaExclamationCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="swam-btn-primary w-full py-4 px-6 rounded-full text-xs sm:text-[13px]"
                  >
                    {status === "submitting" ? (
                      <>
                        <FaSpinner className="animate-spin text-navy-950" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <FaPaperPlane className="text-navy-950" />
                        <span>Submit Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Corporate office on the map */}
        <section className="contact-map" aria-label="Corporate office location" data-aos="fade-up">
          <iframe
            className="contact-map-frame"
            src={MAP_EMBED}
            title="SWAM Buildcon corporate office on Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="contact-map-shade" aria-hidden="true" />
          <a className="contact-map-link" href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer">
            <MdDirections className="contact-map-link-icon" aria-hidden="true" />
            <span>Get directions</span>
            <FiArrowUpRight className="contact-map-link-arrow" aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  );
};

export default ContactUs;
