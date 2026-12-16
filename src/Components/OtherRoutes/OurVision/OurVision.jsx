import React from "react";
import { FaLocationArrow } from "react-icons/fa";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";

const OurVision = () => {
  return (
    <section className="editorial-light py-16 sm:py-20 lg:py-28 bg-navy-950 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text Content */}
          <div className="lg:col-span-7">
            <div
              data-aos="fade-up"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3"
            >
              <span className="w-6 h-[2px] bg-gold-400" />
              OUR VISION
            </div>

            <h2
              data-aos="fade-up"
              data-aos-delay="150"
              className="text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight mb-6"
            >
              Transforming Homes <br />
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400">
                Into Works Of Art
              </span>
            </h2>

            <div className="space-y-4 text-slate-300 font-light text-base sm:text-lg leading-relaxed mb-8">
              <p>
                Our vision is to be a leading force in the real estate industry, known for our
                dedication to architectural perfection, design innovation, and the creation of
                enduring value for our clients.
              </p>
              <p>
                We aim to transform the skyline of communities and shape the future of real estate
                by developing iconic, sustainable structures that inspire and enrich the lives of
                those who inhabit them.
              </p>
            </div>

            {/* Checklist */}
            <div className="p-4 sm:p-6 rounded-2xl bg-navy-900/80 border border-navy-800 shadow-xl w-full lg:max-w-lg">
              <ul className="space-y-3.5 text-slate-200 font-medium text-sm sm:text-base">
                <li className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
                    <FaLocationArrow className="w-3.5 h-3.5" />
                  </span>
                  <span>We are driven by certified professionalism &amp; engineering excellence</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
                    <FaLocationArrow className="w-3.5 h-3.5" />
                  </span>
                  <span>We exclusively procure high-grade, resilient construction materials</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
                    <FaLocationArrow className="w-3.5 h-3.5" />
                  </span>
                  <span>100% Client satisfaction, on-time possession &amp; transparency</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-5" data-aos="fade-left">
            <div className="relative rounded-2xl overflow-hidden border border-navy-800 shadow-2xl bg-navy-900 group">
              <ImageReveal
                src="https://images.unsplash.com/photo-1627141234469-24711efb373c?q=80&w=2069&auto=format&fit=crop"
                alt="SWAM Real Estate Vision"
                className="w-full h-[280px] sm:h-[400px] lg:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurVision;
