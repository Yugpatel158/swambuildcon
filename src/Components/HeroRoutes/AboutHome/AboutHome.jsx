import React from "react";
import { Link } from "react-router-dom";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import AnimatedCounter from "../../Common/AnimatedCounter/AnimatedCounter";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

const AboutHome = () => {
  return (
    <section className="editorial-light relative bg-navy-950 py-20 lg:py-32 overflow-hidden border-t border-navy-850">
      {/* Subtle zero-blur ambient accent */}
      <div
        className="absolute top-1/2 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(168,191,214,0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image with Experience Badge */}
          <div className="lg:col-span-6 relative" data-aos="fade-right">
            <div className="relative rounded-2xl overflow-hidden border border-navy-800 shadow-2xl bg-navy-900 group">
              <ImageReveal
                src="/Img/Shypram HightsDHRUVIN SIR_page-0010.jpg"
                alt="SWAM Architecture and Interior"
                className="w-full h-[300px] sm:h-[420px] lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating Experience Badge */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="experience-badge-plaque absolute bottom-3 right-3 sm:-bottom-8 sm:right-6 p-3.5 sm:p-6 rounded-2xl flex items-center gap-3 sm:gap-4 max-w-[calc(100%-1.5rem)] sm:max-w-xs"
            >
              <div className="experience-badge-number swam-numeral text-5xl sm:text-6xl shrink-0">
                <AnimatedCounter target="25" suffix="" />
                <span className="experience-badge-plus">+</span>
              </div>
              <div className="experience-badge-label text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.24em] font-medium leading-relaxed pl-3.5 sm:pl-4">
                Years Of <br />
                <span className="experience-badge-highlight font-semibold">Excellence</span>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-6 pt-2 sm:pt-8 lg:pt-0" data-aos="fade-left">
            <div className="swam-eyebrow mb-5">
              <span className="swam-eyebrow-rule" />
              ABOUT US
            </div>

            <h2 className="swam-display text-white mb-6">
              Transforming Homes <br />
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#d3dfeb] via-gold-200 to-gold-400">
                Into Works Of Art
              </span>
            </h2>

            <div className="space-y-4 text-slate-300 text-base sm:text-lg font-light leading-relaxed mb-8">
              <p>
                <span className="text-gold-400 font-semibold">SWAM</span> stands for experience,
                expertise, and excellence in building strong and reliable structures. With years
                of hands-on execution across residential and commercial projects, we focus on
                creating durable foundations, quality craftsmanship, and long-lasting performance.
              </p>
              <p>
                Driven by our mission, SWAM is committed to delivering innovative, sustainable,
                and high-quality real estate solutions that enhance communities and improve
                lifestyles. Our vision is to be a leading force in the real estate industry by
                developing iconic, future-ready spaces.
              </p>
            </div>

            {/* Value checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 mb-10 text-[14.5px] tracking-[0.01em] text-slate-200">
              <div className="flex items-center gap-3 py-3.5 border-t border-navy-800">
                <FiCheckCircle className="w-[15px] h-[15px] text-gold-400 shrink-0 stroke-[1.5]" />
                <span>Prime Strategic Locations</span>
              </div>
              <div className="flex items-center gap-3 py-3.5 border-t border-navy-800">
                <FiCheckCircle className="w-[15px] h-[15px] text-gold-400 shrink-0 stroke-[1.5]" />
                <span>Unmatched Build Quality</span>
              </div>
              <div className="flex items-center gap-3 py-3.5 border-t border-navy-800">
                <FiCheckCircle className="w-[15px] h-[15px] text-gold-400 shrink-0 stroke-[1.5]" />
                <span>Modern Architectural Design</span>
              </div>
              <div className="flex items-center gap-3 py-3.5 border-t border-navy-800">
                <FiCheckCircle className="w-[15px] h-[15px] text-gold-400 shrink-0 stroke-[1.5]" />
                <span>Transparent Legal Processes</span>
              </div>
            </div>

            {/* CTA Button */}
            <div>
              <Link
                to="/about"
                className="swam-btn-dark px-7 py-3.5 text-xs sm:text-[13px] rounded-full group"
              >
                <span>Discover Our Story</span>
                <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHome;
