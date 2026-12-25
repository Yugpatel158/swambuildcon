import { useRef } from "react";
import { motion as Motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

const CURTAIN_EASE = [0.76, 0, 0.24, 1];
const SETTLE_EASE = [0.22, 1, 0.36, 1];

/**
 * Cinematic image reveal: a navy curtain lifts while the photograph settles
 * from a slight zoom, then drifts with a gentle scroll parallax.
 * The container must be given an explicit height via className.
 */
const ImageReveal = ({ src, alt, className = "", width, height, parallax = true }) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const revealed = inView || reduced;

  return (
    <div
      ref={ref}
      className={`relative w-full h-full overflow-hidden bg-navy-900 ${className}`}
      style={{ width, height }}
    >
      <Motion.div
        className="absolute inset-x-0 -inset-y-[6%]"
        style={reduced || !parallax ? undefined : { y }}
      >
        <Motion.img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
          initial={reduced ? false : { scale: 1.16 }}
          animate={revealed ? { scale: 1 } : undefined}
          transition={{ duration: 1.9, ease: SETTLE_EASE }}
        />
      </Motion.div>

      {/* Curtain */}
      <Motion.div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-navy-900 origin-top pointer-events-none"
        initial={reduced ? false : { scaleY: 1 }}
        animate={revealed ? { scaleY: 0 } : undefined}
        transition={{ duration: 1.15, ease: CURTAIN_EASE }}
      />
    </div>
  );
};

export default ImageReveal;
