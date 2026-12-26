import { useCallback, useEffect, useRef, useState } from "react";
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
import { setScrollLocked } from "../../../hooks/smoothScroll";
import HeroStats from "./HeroStats";
import HeroAtmosphere from "./HeroAtmosphere";
import "./HeroHome.css";

/* One HD (1080p) drone-style flyover per project, played in order; 720p versions for phones */
const heroClips = [
  {
    id: 0,
    title: "Signet",
    video: "/Videos/hero/signet.mp4",
    mobile: "/Videos/hero/signet-720.mp4",
    poster: "/Videos/hero/signet.jpg",
    projectName: "Signet",
    path: "/signet",
  },
  {
    id: 1,
    title: "Swam Symphony",
    video: "/Videos/hero/symphony.mp4",
    mobile: "/Videos/hero/symphony-720.mp4",
    poster: "/Videos/hero/symphony.jpg",
    projectName: "Swam Symphony",
    path: "/projects/swam-symphony",
  },
  {
    id: 2,
    title: "Shypram Heights",
    video: "/Videos/hero/shypram.mp4",
    mobile: "/Videos/hero/shypram-720.mp4",
    poster: "/Videos/hero/shypram.jpg",
    projectName: "Shypram Heights",
    path: "/projects/shypram-hights",
  },
];

const EASE = [0.22, 1, 0.36, 1];
const SHUTTER_EASE = [0.76, 0, 0.24, 1];
const DISSOLVE_EASE = [0.45, 0, 0.2, 1];
/* Start the next clip this many seconds before the current one ends, so both are moving during the dissolve */
const LEAD_S = 2.1;
/* After this, the incoming clip is fully opaque and the outgoing one can rest */
const SETTLE_MS = 2000;

/* Film dissolve: incoming clip fades in while racking focus and settling from a slow push-in;
   the outgoing clip keeps playing, drifting forward and dimming beneath it. */
const clipVariants = (soft) => ({
  active: {
    opacity: 1,
    scale: 1,
    visibility: "visible",
    filter: "blur(0px) brightness(1)",
    transitionEnd: { filter: "none" },
    transition: {
      opacity: { duration: 1.8, ease: DISSOLVE_EASE },
      scale: { duration: 2.8, ease: EASE },
      filter: { duration: 1.7, ease: EASE },
    },
  },
  outgoing: {
    opacity: 1,
    scale: 1.05,
    visibility: "visible",
    filter: "blur(0px) brightness(0.78)",
    transition: { duration: 2.4, ease: EASE },
  },
  idle: {
    opacity: 0,
    scale: 1.08,
    filter: soft ? "blur(0px) brightness(1.12)" : "blur(12px) brightness(1.12)",
    transitionEnd: { visibility: "hidden" },
    transition: {
      opacity: { duration: 0.6 },
      scale: { duration: 0, delay: 0.6 },
      filter: { duration: 0, delay: 0.6 },
    },
  },
});

function HeroClip({ clip, i, role, playing, preload, onVideo, variants, instant }) {
  const ref = useRef(null);
  const prevRole = useRef(role);

  useEffect(() => {
    onVideo(i, ref.current);
    return () => onVideo(i, null);
  }, [onVideo, i]);

  /* Restart from the first frame each time this clip takes the stage */
  useEffect(() => {
    const v = ref.current;
    const was = prevRole.current;
    prevRole.current = role;
    if (v && role === "active" && was === "idle") {
      try {
        v.currentTime = 0;
      } catch {
        /* not seekable yet: it starts at 0 anyway */
      }
    }
  }, [role]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (role !== "idle" && playing) v.play().catch(() => {});
    else v.pause();
  }, [role, playing]);

  return (
    <Motion.div
      className="absolute inset-0 will-change-[opacity,transform]"
      style={{ zIndex: role === "active" ? 2 : role === "outgoing" ? 1 : 0 }}
      variants={variants}
      initial={false}
      animate={role}
      transition={instant ? { duration: 0 } : undefined}
    >
      <video
        ref={ref}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        playsInline
        loop
        preload={preload}
        poster={clip.poster}
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src={clip.mobile} type="video/mp4" media="(max-width: 767px)" />
        <source src={clip.video} type="video/mp4" />
      </video>
    </Motion.div>
  );
}

/** CTA that leans toward the cursor, wrapped in a slowly orbiting platinum glint */
function Magnetic({ children, disabled }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 170, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 170, damping: 15, mass: 0.4 });
  const onMove = (e) => {
    if (disabled || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.2);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <Motion.div className="hero-cta" style={{ x: sx, y: sy }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </Motion.div>
  );
}

const HeroHome = () => {
  const reduced = useReducedMotion();
  const ready = useRouteReady();
  const sectionRef = useRef(null);
  const videosRef = useRef([]);
  const registerVideo = useCallback((i, el) => {
    videosRef.current[i] = el;
  }, []);
  const [index, setIndex] = useState(0);
  const [settled, setSettled] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const [isSmall] = useState(() => typeof window !== "undefined" && window.innerWidth < 768);
  const [variants] = useState(() => clipVariants(isSmall));
  const frameMax = isSmall ? 10 : 22;
  const clip = heroClips[index];
  const transitioning = settled !== index;
  const playing = ready && !reduced && !videoOpen;
  const nextIndex = (index + 1) % heroClips.length;

  const roleOf = (i) => (i === index ? "active" : transitioning && i === settled ? "outgoing" : "idle");

  /* Scroll choreography: footage sinks & scales, eases into an inset rounded frame; CTAs lift & fade */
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

  /* Progress of the clip on screen, read from the video itself */
  const barFill = useMotionValue(reduced ? 1 : 0);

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

  /* Rest the outgoing clip once the dissolve has finished */
  useEffect(() => {
    if (!transitioning) return undefined;
    const id = window.setTimeout(() => setSettled(index), SETTLE_MS);
    return () => window.clearTimeout(id);
  }, [index, transitioning]);

  /* Advance from the footage's own clock, so a slow connection never skips a clip */
  useEffect(() => {
    if (!playing) return undefined;
    let raf = 0;
    let fired = false;
    barFill.set(0);
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const v = videosRef.current[index];
      if (!v || !Number.isFinite(v.duration) || v.duration <= 0) return;
      const progress = Math.min(1, v.currentTime / Math.max(2, v.duration - LEAD_S));
      barFill.set(progress);
      if (progress >= 1 && !fired) {
        fired = true;
        setIndex((i) => (i + 1) % heroClips.length);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [index, playing, barFill]);

  /* Film modal: Escape to close + scroll lock */
  useEffect(() => {
    if (!videoOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setVideoOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setScrollLocked(true);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      setScrollLocked(false);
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
                {/* Intro zoom + lens focus pull */}
                <Motion.div
                  className="absolute inset-0"
                  initial={reduced ? false : { scale: 1.22, filter: "blur(16px) brightness(0.6)" }}
                  animate={
                    ready
                      ? { scale: 1, filter: "blur(0px) brightness(1)", transitionEnd: { filter: "none" } }
                      : undefined
                  }
                  transition={{
                    scale: { duration: 2.6, ease: EASE, delay: 0.1 },
                    filter: { duration: 2, ease: EASE, delay: 0.25 },
                  }}
                >
                  {heroClips.map((c, i) => {
                    const role = roleOf(i);
                    return (
                      <HeroClip
                        key={c.id}
                        clip={c}
                        i={i}
                        role={role}
                        playing={playing}
                        preload={role !== "idle" || i === nextIndex ? "auto" : "metadata"}
                        onVideo={registerVideo}
                        variants={variants}
                        instant={reduced}
                      />
                    );
                  })}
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

          {/* Ambient light motes + bokeh */}
          {!reduced && <HeroAtmosphere active={ready && !videoOpen} />}

          {/* Anamorphic lens flare, once, as the frame opens */}
          {ready && !reduced && (
            <div className="hero-flare" aria-hidden="true">
              <span className="hero-flare-streak" />
              <span className="hero-flare-core" />
            </div>
          )}
        </Motion.div>

        <div className="relative z-10 w-full">
          {/* ── First fold (100vh): CTAs + clip progress ── */}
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
              <Magnetic disabled={reduced}>
                <Link
                  to={clip.path}
                  className="swam-btn-primary flex-1 min-h-[56px] py-3 pl-7 pr-2 text-xs sm:text-[12.5px] rounded-full group justify-between sm:justify-center"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <Motion.span
                      key={clip.projectName}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      Explore {clip.projectName}
                    </Motion.span>
                  </AnimatePresence>
                  <span className="w-10 h-10 shrink-0 rounded-full bg-navy-950 text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                    <FiArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </Magnetic>

              <Magnetic disabled={reduced}>
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="swam-btn-secondary flex-1 min-h-[56px] py-3 pl-2 pr-7 text-xs sm:text-[12.5px] rounded-full group justify-start sm:justify-center"
                >
                  <span className="hero-play relative w-10 h-10 shrink-0 rounded-full border border-gold-300/45 text-white flex items-center justify-center transition-colors duration-300 group-hover:bg-white group-hover:text-navy-950">
                    <FiPlay className="w-3.5 h-3.5 ml-0.5" />
                  </span>
                  <span>Watch Drone Tour</span>
                </button>
              </Magnetic>
            </Motion.div>

            {/* Clip progress — hairline bars only */}
            <Motion.div
              className="mt-7 sm:mt-9 flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Choose a project"
              initial={reduced ? false : { opacity: 0 }}
              animate={ready ? { opacity: 1 } : undefined}
              transition={introDelay(1.5)}
            >
              {heroClips.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${c.title}`}
                  onClick={() => goTo(i)}
                  className="py-3 px-0.5"
                >
                  <span className={`hero-bar ${i === index ? "is-active" : ""}`}>
                    {i === index && <Motion.span className="hero-bar-fill" style={{ scaleX: barFill }} />}
                  </span>
                </button>
              ))}
            </Motion.div>
          </Motion.div>

          {/* ── Below the fold: stats on the footage ── */}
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
            data-lenis-prevent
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
