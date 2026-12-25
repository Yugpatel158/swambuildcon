import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiPlay, FiX } from "react-icons/fi";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { useRouteReady } from "../../../hooks/routeReady";
import HeroStats from "./HeroStats";
import "./HeroHome.css";

const heroSlides = [
  { id: 0, image: "/Images/projectsImages/Image1.jpg", projectName: "Signet", path: "/signet" },
  { id: 1, image: "/Images/swam symphony/swam-symphony-cover.jpg", projectName: "Swam Symphony", path: "/projects/swam-symphony" },
  { id: 2, image: "/Images/swam Hights/shypram-hights-cover.jpg", projectName: "Shypram Heights", path: "/projects/shypram-hights" },
];

const AUTOPLAY_MS = 7000;
const SLATS = 6;
const EASE = [0.22, 1, 0.36, 1];
const SHUTTER_EASE = [0.76, 0, 0.24, 1];

/**
 * New slide rises in through vertical "architectural" slats, staggered across
 * the frame (direction alternates per slide).
 */
const SLAT_STAGGER = 0.075;
const SLAT_ZOOM = 1.8;
/* Last slat's delay + its zoom, so the base image swaps only once every slat is at rest */
const SLAT_TOTAL_MS = ((SLATS - 1) * SLAT_STAGGER + SLAT_ZOOM) * 1000 + 80;

function SlatReveal({ src, reverse }) {
  const order = (i) => (reverse ? SLATS - 1 - i : i);
  return (
    <div className="absolute inset-0">
      {Array.from({ length: SLATS }).map((_, i) => {
        const left = (i * 100) / SLATS;
        const right = Math.max(0, 100 - ((i + 1) * 100) / SLATS - 0.2); // tiny overlap hides seams
        const delay = order(i) * SLAT_STAGGER;
        return (
          <Motion.div
            key={i}
            className="absolute inset-0 overflow-hidden"
            initial={{ clipPath: `inset(100% ${right}% 0% ${left}%)` }}
            animate={{ clipPath: `inset(0% ${right}% 0% ${left}%)` }}
            transition={{ duration: 1.2, ease: SHUTTER_EASE, delay }}
          >
            <Motion.img
              src={src}
              alt=""
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ scale: 1.14, y: "4%" }}
              animate={{ scale: 1, y: "0%" }}
              transition={{ duration: SLAT_ZOOM, ease: EASE, delay }}
            />
          </Motion.div>
        );
      })}
    </div>
  );
}

const HeroHome = () => {
  const reduced = useReducedMotion();
  const ready = useRouteReady();
  const sectionRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [settled, setSettled] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const [frameMax] = useState(() => (typeof window !== "undefined" && window.innerWidth < 640 ? 10 : 22));
  const slide = heroSlides[index];
  const baseIndex = reduced ? index : settled;
  const transitioning = !reduced && settled !== index;
  const playing = ready && !reduced && !videoOpen;

  /* Scroll choreography: photo sinks & scales, eases into an inset rounded frame; CTAs lift & fade */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const frameInset = useTransform(scrollYProgress, [0.04, 0.42], [0, frameMax]);
  const frameRadius = useTransform(scrollYProgress, [0.04, 0.42], [0, 28]);
  const frameClip = useMotionTemplate`inset(${frameInset}px round ${frameRadius}px)`;

  /* Pointer parallax + cursor spotlight (desktop mouse only) */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 50, damping: 18, mass: 0.7 });
  const sy = useSpring(py, { stiffness: 50, damping: 18, mass: 0.7 });
  const imgX = useTransform(sx, (v) => v * -18);
  const imgY = useTransform(sy, (v) => v * -12);

  const handlePointerMove = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    px.set((x / r.width - 0.5) * 2);
    py.set((y / r.height - 0.5) * 2);
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
  };
  const resetPointer = () => {
    px.set(0);
    py.set(0);
  };

  /* Warm the cache so slat reveals never wait on the network */
  useEffect(() => {
    heroSlides.forEach((s) => {
      const img = new Image();
      img.src = s.image;
    });
  }, []);

  /* Settle the slat reveal: swap the base image once the new slide is fully at rest */
  useEffect(() => {
    if (!transitioning) return undefined;
    const id = window.setTimeout(() => setSettled(index), SLAT_TOTAL_MS);
    return () => window.clearTimeout(id);
  }, [index, transitioning]);

  /* Autoplay */
  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % heroSlides.length), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, playing]);

  /* Film modal: Escape to close + scroll lock */
  useEffect(() => {
    if (!videoOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setVideoOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [videoOpen]);

  const goTo = (i) => {
    if (i === index) return;
    if (transitioning) setSettled(index);
    setIndex(i);
  };

  const introDelay = (d) => ({ duration: 1.1, ease: EASE, delay: d });

  return (
    <>
      <section
        ref={sectionRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        className="luxury-hero relative w-full min-h-[100svh] overflow-hidden bg-navy-950"
        aria-roledescription="carousel"
        aria-label="Featured SWAM developments"
      >
        {/* ── Frame: full-bleed, easing into an inset rounded frame on scroll ── */}
        <Motion.div className="absolute inset-0 z-0 overflow-hidden" style={reduced ? undefined : { clipPath: frameClip }}>
          {/* Scroll depth */}
          <Motion.div className="absolute inset-0 will-change-transform" style={reduced ? undefined : { y: bgY, scale: bgScale }}>
            {/* Pointer parallax */}
            <Motion.div className="absolute -inset-8" style={reduced ? undefined : { x: imgX, y: imgY }}>
              {/* Opening aperture */}
              <Motion.div
                className="absolute inset-0"
                initial={reduced ? false : { clipPath: "inset(0% 50% 0% 50%)" }}
                animate={ready ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
                transition={{ duration: 1.7, ease: SHUTTER_EASE, delay: 0.1 }}
              >
                <Motion.div
                  className="absolute inset-0"
                  initial={reduced ? false : { scale: 1.22 }}
                  animate={ready ? { scale: 1 } : undefined}
                  transition={{ duration: 2.6, ease: EASE, delay: 0.1 }}
                >
                  {/* Slow, continuous Ken Burns across every slide */}
                  <div className={`absolute inset-0 ${reduced ? "" : "animate-kenburns"}`}>
                    <img
                      key={heroSlides[baseIndex].image}
                      src={heroSlides[baseIndex].image}
                      alt=""
                      fetchPriority="high"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    {transitioning && (
                      <SlatReveal
                        key={index}
                        src={slide.image}
                        reverse={index % 2 === 1}
                      />
                    )}
                  </div>

                  {/* Light glint sweeping the facade on each slide */}
                  {ready && !reduced && <div key={`sweep-${index}`} className="hero-sweep" aria-hidden="true" />}
                </Motion.div>
              </Motion.div>
            </Motion.div>
          </Motion.div>

          {/* ── Cinematic grading ── */}
          <div className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none bg-gradient-to-t from-navy-950 via-navy-950/70 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-48 pointer-events-none bg-gradient-to-b from-navy-950/75 to-transparent" />
          <div className="hero-vignette absolute inset-0 pointer-events-none" />
          <div className="hero-spotlight absolute inset-0 pointer-events-none" aria-hidden="true" />
          <div className="hero-grain absolute inset-0 pointer-events-none" />
        </Motion.div>

        <div className="relative z-10 w-full">
          {/* ── First fold (100vh): CTAs + slide progress ── */}
          <Motion.div
            className="min-h-[100svh] w-full flex flex-col justify-end pt-28 pb-10 sm:pb-14"
            style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
          >
            <Motion.div
              className="w-full max-w-xs sm:max-w-none mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4"
              initial={reduced ? false : { opacity: 0, y: 26 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={introDelay(1.2)}
            >
              <Link
                to={slide.path}
                className="swam-btn-primary min-h-[56px] py-3 pl-7 pr-2 text-xs sm:text-[12.5px] rounded-full group justify-between sm:justify-center"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <Motion.span
                    key={slide.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    Explore {slide.projectName}
                  </Motion.span>
                </AnimatePresence>
                <span className="w-10 h-10 shrink-0 rounded-full bg-navy-950 text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                  <FiArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="swam-btn-secondary min-h-[56px] py-3 pl-2 pr-7 text-xs sm:text-[12.5px] rounded-full group justify-start sm:justify-center"
              >
                <span className="hero-play relative w-10 h-10 shrink-0 rounded-full border border-gold-300/45 text-white flex items-center justify-center transition-colors duration-300 group-hover:bg-white group-hover:text-navy-950">
                  <FiPlay className="w-3.5 h-3.5 ml-0.5" />
                </span>
                <span>Watch Drone Tour</span>
              </button>
            </Motion.div>

            {/* Slide progress — hairline bars only */}
            <Motion.div
              className="mt-7 sm:mt-9 flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Choose a development"
              initial={reduced ? false : { opacity: 0 }}
              animate={ready ? { opacity: 1 } : undefined}
              transition={introDelay(1.5)}
            >
              {heroSlides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${s.projectName}`}
                  onClick={() => goTo(i)}
                  className="py-3 px-0.5"
                >
                  <span className={`hero-bar ${i === index ? "is-active" : ""}`}>
                    {i === index && (
                      <span
                        key={`${index}-${playing}`}
                        className="hero-bar-fill"
                        style={{
                          animationDuration: `${AUTOPLAY_MS}ms`,
                          animationPlayState: playing ? "running" : "paused",
                        }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </Motion.div>
          </Motion.div>

          {/* ── Below the fold: stats on the photography ── */}
          <div className="pb-10 sm:pb-14">
            <HeroStats />
          </div>
        </div>

        {/* ── Right rail: social + signature ── */}
        <Motion.div
          className="hidden lg:flex absolute right-6 xl:right-8 top-[50svh] -translate-y-1/2 z-10 flex-col items-center gap-5 text-white/85 [filter:drop-shadow(0_1px_10px_rgba(5,10,18,0.75))]"
          initial={reduced ? false : { opacity: 0, x: 12 }}
          animate={ready ? { opacity: 1, x: 0 } : undefined}
          transition={introDelay(1.6)}
        >
          <a
            href="https://www.instagram.com/swam.buildcon/"
            target="_blank"
            rel="noreferrer"
            aria-label="SWAM Buildcon on Instagram"
            className="p-1 hover:text-white transition-colors duration-300"
          >
            <FaInstagram className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61590444792395"
            target="_blank"
            rel="noreferrer"
            aria-label="SWAM Buildcon on Facebook"
            className="p-1 hover:text-white transition-colors duration-300"
          >
            <FaFacebookF className="w-3.5 h-3.5" />
          </a>
          <span className="w-px h-14 bg-gradient-to-b from-white/30 to-white/5" aria-hidden="true" />
          <span className="hero-vertical">Crafted in Ahmedabad</span>
        </Motion.div>
      </section>

      {/* ── Film modal ── */}
      <AnimatePresence>
        {videoOpen && (
          <Motion.div
            className="fixed inset-0 z-[70] bg-navy-950/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="SWAM drone film"
            onClick={() => setVideoOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              className="swam-icon-btn absolute top-5 right-5 sm:top-8 sm:right-8 w-12 h-12 z-10"
              aria-label="Close film"
              autoFocus
            >
              <FiX className="w-5 h-5" />
            </button>
            <Motion.div
              className="relative max-w-6xl w-full rounded-2xl overflow-hidden border border-gold-400/25 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] bg-black"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <video className="w-full aspect-video object-cover" autoPlay controls playsInline>
                <source src="/Images/DroneVideo/SIGNETDroneVideo.mp4" type="video/mp4" />
                Your browser does not support HTML5 video.
              </video>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HeroHome;
