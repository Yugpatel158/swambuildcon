import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCompass, FiHome, FiLayers } from "react-icons/fi";

const signetHighlights = [
  { icon: FiHome, label: "3 & 4 BHK Sky Homes" },
  { icon: FiLayers, label: "20 Curated Amenities" },
  { icon: FiCompass, label: "New Ranip, Ahmedabad North" },
];

const OnlyText = () => {
  return (
    <section className="editorial-quote bg-navy-950 py-20 sm:py-28 border-y border-white/10 relative overflow-hidden">
      {/* Zero-blur ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-40 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(168,191,214,0.1) 0%, transparent 70%)" }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10" data-aos="fade-up">
        <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.28em] uppercase text-gold-300 mb-5">
          <span className="w-6 h-px bg-gold-400/60" />
          <span>Signature Development · Signet</span>
          <span className="w-6 h-px bg-gold-400/60" />
        </div>

        <p className="text-xl sm:text-2xl md:text-3xl font-light text-slate-200 leading-relaxed mb-8 max-w-3xl mx-auto">
          Thoughtfully planned{" "}
          <span className="text-gold-400 font-medium">3 &amp; 4 BHK luxury residences</span>{" "}
          tailored to modern family living. Experience serene architecture at{" "}
          <span className="text-white font-medium">Signet</span> in New Ranip, Ahmedabad North.
        </p>

        {/* Real Estate Specification Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-9">
          {signetHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-900/75 border border-gold-300/20 text-xs font-medium tracking-wide text-slate-200"
              >
                <Icon className="w-3.5 h-3.5 text-gold-300" />
                <span>{item.label}</span>
              </span>
            );
          })}
        </div>

        <div>
          <Link
            to="/signet"
            className="swam-btn-outline px-7 py-3.5 text-xs sm:text-[13px] rounded-full group"
          >
            <span>Explore Signet Residences</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OnlyText;
