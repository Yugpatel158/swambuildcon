import React from "react";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import { FiTarget, FiEye } from "react-icons/fi";

const OurGoals = () => {
  const teamMembers = [
    {
      id: "01",
      name: "Dinesh Patel",
      role: "Director",
      image: "/image.jpeg",
    },
    {
      id: "02",
      name: "Dhruvin Patel",
      role: "Managing Director",
      image: "/Image2.jpg",
    },
  ];

  return (
    <section className="bg-navy-950 py-20 lg:py-28 relative overflow-hidden border-t border-white/10">
      {/* Zero-blur ambient background glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[640px] h-[320px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(168,191,214,0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-18">
          <div
            data-aos="fade-up"
            className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3"
          >
            <span className="w-6 h-px bg-gold-400" />
            <span>Our Purpose &amp; Ambition</span>
            <span className="w-6 h-px bg-gold-400" />
          </div>
          <h2
            data-aos="fade-up"
            data-aos-delay="120"
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight"
          >
            Where Quality Meets <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400">
              Long-Term Value
            </span>
          </h2>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mb-20 lg:mb-28">
          {/* Mission Card */}
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="group relative rounded-3xl bg-gradient-to-b from-navy-900/95 via-navy-900 to-navy-950 border border-gold-400/20 hover:border-gold-300/45 overflow-hidden shadow-[0_22px_54px_-20px_rgba(4,9,15,0.9)] transition-all duration-400 hover:-translate-y-1"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent"
            />
            <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden">
              <ImageReveal
                src="/Images/OurMissionImage.jpeg"
                alt="SWAM Mission"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/35 to-transparent" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-navy-950/80 backdrop-blur-md border border-gold-300/30 text-gold-200 text-[10px] font-semibold uppercase tracking-[0.2em]">
                <FiTarget className="w-3.5 h-3.5 text-gold-300" />
                <span>Pillar I · Mission</span>
              </div>
            </div>

            <div className="p-6 sm:p-7 lg:p-9">
              <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight mb-3">
                Our Mission
              </h3>
              <p className="text-slate-300 font-light leading-relaxed text-sm sm:text-base">
                At SWAM Buildcon, our mission is to create exceptional living and commercial spaces
                that stand the test of time. We are committed to delivering high-quality, innovative,
                and sustainable real estate solutions that enhance the lives of our clients and
                communities—grounded in integrity, craftsmanship, and lasting value.
              </p>
            </div>
          </div>

          {/* Vision Card */}
          <div
            data-aos="fade-up"
            data-aos-delay="250"
            className="group relative rounded-3xl bg-gradient-to-b from-navy-900/95 via-navy-900 to-navy-950 border border-gold-400/20 hover:border-gold-300/45 overflow-hidden shadow-[0_22px_54px_-20px_rgba(4,9,15,0.9)] transition-all duration-400 hover:-translate-y-1"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent"
            />
            <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden">
              <ImageReveal
                src="/Images/OurVisionImage.jpeg"
                alt="SWAM Vision"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/35 to-transparent" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-navy-950/80 backdrop-blur-md border border-gold-300/30 text-gold-200 text-[10px] font-semibold uppercase tracking-[0.2em]">
                <FiEye className="w-3.5 h-3.5 text-gold-300" />
                <span>Pillar II · Vision</span>
              </div>
            </div>

            <div className="p-6 sm:p-7 lg:p-9">
              <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight mb-3">
                Our Vision
              </h3>
              <p className="text-slate-300 font-light leading-relaxed text-sm sm:text-base">
                Our vision is to lead the regional real estate landscape through architectural
                elegance, structural precision, and thoughtful urban planning. We strive to shape
                modern skylines with sustainable, iconic developments that enrich everyday living
                for generations.
              </p>
            </div>
          </div>
        </div>

        {/* Leadership Team Section */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div
            data-aos="fade-up"
            className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3"
          >
            <span className="w-6 h-px bg-gold-400" />
            <span>Executive Leadership</span>
            <span className="w-6 h-px bg-gold-400" />
          </div>
          <h2
            data-aos="fade-up"
            data-aos-delay="120"
            className="text-3xl sm:text-4xl font-light text-white mb-4"
          >
            The Minds Behind The Vision
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-slate-300 text-sm sm:text-base font-light max-w-2xl mx-auto"
          >
            Meet the visionary leaders guiding SWAM Buildcon with decades of engineering mastery
            and an unwavering commitment to architectural excellence.
          </p>
        </div>

        {/* Leadership Portrait Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="group relative rounded-3xl overflow-hidden bg-navy-900 border border-gold-400/20 hover:border-gold-300/50 shadow-[0_22px_50px_-18px_rgba(4,9,15,0.88)] transition-all duration-400 hover:-translate-y-1.5"
            >
              <div className="relative aspect-[4/4.3] overflow-hidden bg-navy-950">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/35 to-transparent pointer-events-none" />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-300 mb-1.5">
                    {member.role}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
                    {member.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurGoals;
