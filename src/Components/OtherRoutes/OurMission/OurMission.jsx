import React from "react";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";

const OurMission = () => {
  return (
    <section className="editorial-light py-16 sm:py-20 lg:py-28 bg-navy-900/40 border-t border-navy-850 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Image */}
          <div className="lg:col-span-6 order-2 lg:order-1" data-aos="fade-right">
            <div className="relative rounded-2xl overflow-hidden border border-navy-800 shadow-2xl bg-navy-900 group">
              <ImageReveal
                src="https://images.unsplash.com/photo-1758448511648-d7d8e1993c3f?q=80&w=1480&auto=format&fit=crop"
                alt="SWAM Mission & Craftsmanship"
                className="w-full h-[280px] sm:h-[400px] lg:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Right Text */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div
              data-aos="fade-up"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3"
            >
              <span className="w-6 h-[2px] bg-gold-400" />
              OUR MISSION
            </div>

            <h2
              data-aos="fade-up"
              data-aos-delay="150"
              className="text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight mb-6"
            >
              Innovative Real Estate. <br />
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400">
                Lasting Value.
              </span>
            </h2>

            <div className="space-y-4 text-slate-300 font-light text-base sm:text-lg leading-relaxed mb-6">
              <p>
                At SWAM Buildcon, our mission is to create exceptional living and commercial spaces
                that stand the test of time. We are committed to delivering high-quality, innovative,
                and sustainable real estate solutions that enhance the lives of our clients and
                communities.
              </p>
              <p>
                With a rigorous focus on integrity, craftsmanship, and customer satisfaction, we strive
                to provide unparalleled experiences for every person we serve, setting new benchmarks
                in urban residential planning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurMission;
