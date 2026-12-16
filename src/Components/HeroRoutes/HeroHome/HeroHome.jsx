import React, { useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiPlay,
  FiX,
  FiAward,
  FiHome,
  FiShield,
  FiCheckCircle,
} from "react-icons/fi";

const heroSlides = [
  {
    id: 0,
    image: "/Images/projectsImages/Image1.jpg",
    projectName: "Signet",
    slug: "signet",
  },
  {
    id: 1,
    image: "/Images/swam symphony/swam-symphony-cover.jpg",
    projectName: "Swam Symphony",
    slug: "swam-symphony",
  },
  {
    id: 2,
    image: "/Images/swam Hights/shypram-hights-cover.jpg",
    projectName: "Shypram Heights",
    slug: "shypram-hights",
  },
];

const AUTOPLAY_DELAY = 6000; // 6 seconds per slide

const HeroHome = () => {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const currentSlide = heroSlides[activeIndex] || heroSlides[0];

  return (
    <div className="luxury-hero relative w-full min-h-[112svh] flex flex-col overflow-hidden bg-navy-950">
      {/* Background Animated Swiper */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          autoplay={reduced ? false : { delay: AUTOPLAY_DELAY, disableOnInteraction: false }}
          loop={true}
          speed={reduced ? 0 : 1000}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="w-full h-full"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={slide.id} className="w-full h-full relative overflow-hidden">
              {/* Animated Zoom / Ken Burns Image */}
              <img
                src={slide.image}
                alt={slide.projectName}
                loading="eager"
                decoding="async"
                className={`w-full h-full object-cover object-center ${
                  activeIndex === index && !reduced ? "animate-kenburns" : ""
                }`}
              />

              {/* Balanced Top & Bottom Dark Navy Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/92 via-navy-950/15 to-navy-950/45 pointer-events-none" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Zero-blur Ambient Radial Accents */}
      <div
        className="absolute top-1/4 -left-24 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(168,191,214,0.12) 0%, transparent 68%)" }}
      />
      <div
        className="absolute bottom-1/4 right-0 w-[460px] h-[460px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(73,89,102,0.16) 0%, transparent 68%)" }}
      />

      {/* First-Fold Hero Stage (100svh): Horizontally Centered CTAs */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full min-h-[100svh] pt-24 sm:pt-32 pb-8 sm:pb-12 flex flex-col justify-end">
        {/* Horizontally Centered CTAs */}
        <Motion.div
          className="w-full max-w-xs sm:max-w-none mx-auto flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 sm:gap-4"
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            to={currentSlide.slug === "signet" ? "/signet" : `/projects/${currentSlide.slug}`}
            className="swam-btn-primary w-full sm:w-auto min-h-[50px] sm:min-h-[52px] py-3 px-7 text-xs sm:text-[13px] rounded-full group"
          >
            <span>Explore {currentSlide.projectName}</span>
            <FiArrowRight className="w-4 h-4 text-navy-950 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          <button
            type="button"
            onClick={() => setVideoModalOpen(true)}
            className="swam-btn-secondary w-full sm:w-auto min-h-[50px] sm:min-h-[52px] py-3 px-6 text-xs sm:text-[13px] rounded-full group"
          >
            <span className="w-7 h-7 shrink-0 rounded-full bg-gold-400/15 border border-gold-400/35 group-hover:bg-gold-400 group-hover:border-gold-400 text-gold-300 group-hover:text-navy-950 flex items-center justify-center transition-colors">
              <FiPlay className="w-3.5 h-3.5 ml-0.5" />
            </span>
            <span>Watch Drone Tour</span>
          </button>
        </Motion.div>
      </div>

      {/* Bottom Stats Bar (Hidden above the fold, revealed on scroll) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6 sm:py-8 flex-grow flex items-center">
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6 text-slate-300">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-navy-900/80 border border-gold-500/20 flex items-center justify-center text-gold-400 shrink-0">
              <FiAward className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-lg sm:text-2xl font-bold text-white tracking-tight">25+</div>
              <div className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-wider leading-tight">Years Experience</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-navy-900/80 border border-gold-500/20 flex items-center justify-center text-gold-400 shrink-0">
              <FiHome className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-lg sm:text-2xl font-bold text-white tracking-tight">500+</div>
              <div className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-wider leading-tight">Homes Delivered</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-navy-900/80 border border-gold-500/20 flex items-center justify-center text-gold-400 shrink-0">
              <FiShield className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-lg sm:text-2xl font-bold text-white tracking-tight">100%</div>
              <div className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-wider leading-tight">Legal &amp; RERA Assured</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-navy-900/80 border border-gold-500/20 flex items-center justify-center text-gold-400 shrink-0">
              <FiCheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-lg sm:text-2xl font-bold text-white tracking-tight">4.9 ★</div>
              <div className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-wider leading-tight">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal Popup */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={() => setVideoModalOpen(false)}
        >
          <button
            type="button"
            onClick={() => setVideoModalOpen(false)}
            className="swam-icon-btn absolute top-6 right-6 w-12 h-12 z-50"
            aria-label="Close video player"
          >
            <FiX className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-5xl w-full rounded-3xl overflow-hidden border border-gold-500/40 shadow-2xl bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              className="w-full aspect-video object-cover"
              autoPlay
              controls
              playsInline
            >
              <source src="/Images/DroneVideo/SIGNETDroneVideo.mp4" type="video/mp4" />
              Your browser does not support HTML5 video.
            </video>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroHome;
