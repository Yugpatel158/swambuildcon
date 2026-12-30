/**
 * SWAM luxe primitives: the shared motion and layout vocabulary of the site.
 * Reveal / RevealGroup for content, MaskHeading for display type, ParallaxMedia for imagery.
 */
import { Children, useRef } from "react";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EASE } from "./ease";
import "./Luxe.css";

/** Fades and lifts its content once, as it enters the viewport */
export function Reveal({ as = "div", delay = 0, y = 26, amount = 0.2, className, children, ...rest }) {
  const reduced = useReducedMotion();
  const Comp = Motion[as];
  return (
    <Comp
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.05, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

const groupV = { hidden: {}, shown: (stagger = 0.1) => ({ transition: { staggerChildren: stagger } }) };
const itemV = {
  hidden: { opacity: 0, y: 26 },
  shown: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
};

/** Staggers its RevealItem children into view */
export function RevealGroup({ as = "div", stagger = 0.1, amount = 0.15, className, children, ...rest }) {
  const reduced = useReducedMotion();
  const Comp = Motion[as];
  return (
    <Comp
      className={className}
      variants={groupV}
      custom={stagger}
      initial={reduced ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({ as = "div", className, children, ...rest }) {
  const Comp = Motion[as];
  return (
    <Comp className={className} variants={itemV} {...rest}>
      {children}
    </Comp>
  );
}

/** Display heading whose lines rise from behind a mask. `lines` are strings; `accent` sets in italic. */
export function MaskHeading({ as = "h2", lines = [], accent, className = "", delay = 0, play }) {
  const reduced = useReducedMotion();
  const Tag = Motion[as];
  const all = [...lines.map((t) => ({ t, accent: false })), ...(accent ? [{ t: accent, accent: true }] : [])];
  /* `play` given: animate on that flag (e.g. after the splash); otherwise when scrolled into view */
  const trigger =
    play === undefined ? { whileInView: "shown", viewport: { once: true, amount: 0.4 } } : { animate: play ? "shown" : "hidden" };
  return (
    <Tag className={`lx-h ${className}`} initial={reduced ? false : "hidden"} {...trigger}>
      {all.map((l, i) => (
        <span key={i} className="lx-mask">
          <Motion.span
            className={`lx-mask-line${l.accent ? " lx-accent" : ""}`}
            variants={{
              hidden: { y: "108%" },
              shown: { y: "0%", transition: { duration: 1.15, ease: EASE, delay: delay + i * 0.11 } },
            }}
          >
            {l.t}
          </Motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Eyebrow + masked heading + lead paragraph */
export function SectionHeading({
  eyebrow,
  lines,
  accent,
  lead,
  align = "left",
  size = "lg",
  as = "h2",
  className = "",
  children,
}) {
  return (
    <div className={`lx-heading lx-heading-${align} ${className}`}>
      {eyebrow && (
        <Reveal className="swam-eyebrow" y={12}>
          <span className="swam-eyebrow-rule" />
          {eyebrow}
          {align === "center" && <span className="swam-eyebrow-rule" />}
        </Reveal>
      )}
      <MaskHeading as={as} lines={lines} accent={accent} className={`lx-h-${size}`} delay={0.08} />
      {lead && (
        <Reveal as="p" className="lx-lead" delay={0.25}>
          {lead}
        </Reveal>
      )}
      {Children.count(children) > 0 && (
        <Reveal delay={0.35} className="lx-heading-actions">
          {children}
        </Reveal>
      )}
    </div>
  );
}

/** Image in a rounded frame: unveils on entry, then drifts gently against the scroll */
export function ParallaxMedia({
  src,
  alt = "",
  className = "",
  imgClassName = "",
  strength = 7,
  radius = 20,
  reveal = true,
  eager = false,
  children,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  const from = `inset(10% 8% 10% 8% round ${radius}px)`;
  const to = `inset(0% 0% 0% 0% round ${radius}px)`;
  return (
    <Motion.div
      ref={ref}
      className={`lx-media ${className}`}
      style={{ borderRadius: radius }}
      initial={reduced || !reveal ? false : { clipPath: from }}
      whileInView={{ clipPath: to }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.5, ease: EASE }}
    >
      <Motion.img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={`lx-media-img ${imgClassName}`}
        style={reduced ? undefined : { y, scale: 1 + strength / 50 }}
      />
      {children}
    </Motion.div>
  );
}
