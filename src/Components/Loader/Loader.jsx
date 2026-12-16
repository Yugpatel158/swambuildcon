import { useEffect, useRef } from "react";
import { animate, motion as Motion } from "framer-motion";
import "./Loader.css";

const curtainEase = [0.76, 0, 0.24, 1];
const smoothEase = [0.22, 1, 0.36, 1];

export default function Loader({ duration = 1500, pageName = "Home" }) {
  const durationSec = Math.max(0.65, duration / 1000);
  const pace = duration < 1100 ? 0.62 : 1;
  const percentRef = useRef(null);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: durationSec * 0.86,
      delay: 0.08 * pace,
      ease: [0.35, 0, 0.2, 1],
      onUpdate: (latest) => {
        if (percentRef.current) {
          percentRef.current.textContent = `${Math.round(latest).toString().padStart(2, "0")}%`;
        }
      },
    });
    return () => controls.stop();
  }, [durationSec, pace]);

  return (
    <Motion.div
      className="luxury-splash"
      role="status"
      aria-label={`Opening ${pageName}`}
      initial={{ y: 0 }}
      exit={{
        y: "-100%",
        transition: { duration: 0.78, ease: curtainEase },
      }}
    >
      {/* Tactile obsidian grain & vertical architectural colonnade lines */}
      <div className="splash-grain" aria-hidden="true" />
      <div className="splash-pillars" aria-hidden="true" />
      <div className="splash-zenith-glow" aria-hidden="true" />

      {/* Double-matted architectural hairline frame with corner brackets */}
      <Motion.div
        className="splash-frame"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.25 } }}
        transition={{ duration: 0.65 * pace, ease: smoothEase }}
      >
        <div className="splash-inner-frame" />
        <span className="splash-corner splash-corner--tl" />
        <span className="splash-corner splash-corner--tr" />
        <span className="splash-corner splash-corner--bl" />
        <span className="splash-corner splash-corner--br" />
      </Motion.div>

      {/* Top architectural metadata */}
      <Motion.div
        className="splash-top-meta"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8, transition: { duration: 0.24 } }}
        transition={{ duration: 0.5 * pace, delay: 0.08 * pace, ease: smoothEase }}
      >
        <span>AHMEDABAD</span>
        <span className="splash-dot" aria-hidden="true" />
        <span>LUXURY LIVING</span>
      </Motion.div>

      {/* Center emblem stage, editorial typography & symmetric progress beam */}
      <Motion.div
        className="splash-center"
        exit={{ opacity: 0, y: -18, scale: 0.97, transition: { duration: 0.34, ease: smoothEase } }}
      >
        <div className="splash-emblem-stage">
          {/* <Motion.div
            className="splash-halo"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85 * pace, ease: smoothEase }}
          /> */}
          {/* <Motion.div
            className="splash-ring-outer"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 24 }}
            transition={{ duration: 1.4 * pace, ease: smoothEase }}
          /> */}
          {/* <Motion.div
            className="splash-ring-inner"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75 * pace, delay: 0.05 * pace, ease: smoothEase }}
          >
            <span className="splash-ring-tick splash-ring-tick--top" />
            <span className="splash-ring-tick splash-ring-tick--bottom" />
          </Motion.div> */}

          <div className="splash-logo-mask">
            <Motion.img
              src="/brand/swam-logo-white.png"
              alt="SWAM Buildcon"
              initial={{ y: 20, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 * pace, ease: smoothEase }}
            />
          </div>
        </div>

        {/* Ceremonial divider with precision double-diamond */}
        <div className="splash-ornament" aria-hidden="true">
          <Motion.span
            className="splash-rule-line splash-rule-line--left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6 * pace, delay: 0.12 * pace, ease: smoothEase }}
          />
          <Motion.span
            className="splash-diamond"
            initial={{ scale: 0, rotate: 45, opacity: 0 }}
            animate={{ scale: 1, rotate: 45, opacity: 1 }}
            transition={{ duration: 0.42 * pace, delay: 0.2 * pace, ease: smoothEase }}
          />
          <Motion.span
            className="splash-rule-line splash-rule-line--right"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6 * pace, delay: 0.12 * pace, ease: smoothEase }}
          />
        </div>

        {/* <Motion.span
          className="splash-kicker"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 * pace, duration: 0.45 * pace, ease: smoothEase }}
        >
          PRESENTING
        </Motion.span> */}

        <Motion.h2
          className="splash-page-title"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 * pace, duration: 0.55 * pace, ease: smoothEase }}
        >
          {pageName}
        </Motion.h2>

        {/* Symmetrical center-out hairline progress & tabular counter */}
        <div className="splash-progress-wrap" aria-hidden="true">
          {/* <div className="splash-progress-track">
            <Motion.div
              className="splash-progress-fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: durationSec * 0.86,
                delay: 0.08 * pace,
                ease: [0.35, 0, 0.2, 1],
              }}
            />
          </div> */}
          {/* <div className="splash-progress-meta">
            <span className="splash-progress-label">CRAFTING EXPERIENCE</span>
            <span ref={percentRef} className="splash-progress-pct">
              00%
            </span>
          </div> */}
        </div>
      </Motion.div>

      {/* Bottom architectural caption */}
      <Motion.div
        className="splash-caption"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: { duration: 0.24 } }}
        transition={{ delay: 0.22 * pace, duration: 0.5 * pace, ease: smoothEase }}
      >
        <span>SWAM BUILDCON</span>
        <span className="splash-caption-sep" aria-hidden="true" />
        <span>DESIGN · CRAFT · LIVING</span>
      </Motion.div>
    </Motion.div>
  );
}
