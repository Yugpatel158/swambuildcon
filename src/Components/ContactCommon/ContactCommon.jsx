import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiPhoneCall } from "react-icons/fi";

const ContactCommon = () => {
  return (
    <section className="bg-navy-950 py-14 sm:py-20 lg:py-24 border-t border-navy-850 relative overflow-hidden">
      {/* Zero-blur ambient lighting */}
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(168,191,214,0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="relative rounded-3xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-gold-400/25 p-6 sm:p-10 lg:p-16 shadow-2xl overflow-hidden"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/45 to-transparent"
          />
          {/* Decorative radial emblem accent in corner */}
          <div
            className="absolute -top-12 -right-12 w-48 h-48 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(168,191,214,0.14) 0%, transparent 70%)" }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3">
                <span className="w-6 h-[2px] bg-gold-400" />
                Private Consultation
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight">
                Schedule A Private <br />
                <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400">
                  Site Visit &amp; Floor Plan Tour
                </span>
              </h2>
              <p className="mt-4 text-slate-300 font-light text-base sm:text-lg">
                Connect with our real estate specialists to book a private site tour, review 3 &amp; 4 BHK
                floor plans, or explore investment opportunities across SWAM developments.
              </p>
            </div>

            <div className="shrink-0 w-full sm:w-auto">
              <Link
                to="/contact"
                className="swam-btn-primary w-full sm:w-auto px-8 py-4 text-xs sm:text-[13px] rounded-full group"
              >
                <FiPhoneCall className="w-4 h-4 text-navy-950" />
                <span>Book a Site Visit</span>
                <FiArrowRight className="w-4 h-4 text-navy-950 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCommon;
