import { useEffect, useRef } from "react";
import { animate, motion as Motion, useInView, useReducedMotion } from "framer-motion";
import { useRouteReady } from "../../../hooks/routeReady";

const stats = [
  { value: 25, suffix: "+", label: "Years of Experience" },
  { value: 500, suffix: "+", label: "Homes Delivered" },
  { value: 100, suffix: "%", label: "Legal & RERA Assured" },
  { value: 4.9, decimals: 1, suffix: "★", label: "Client Satisfaction" },
];

const EASE = [0.22, 1, 0.36, 1];

function CountUp({ value, decimals = 0, start, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || !start) return undefined;
    if (reduced) {
      node.textContent = value.toFixed(decimals);
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 2.2,
      delay,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = v.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [inView, start, value, decimals, delay, reduced]);

  return <span ref={ref}>{(0).toFixed(decimals)}</span>;
}

/** Full-width stats strip just below the hero fold, set directly on the photography. */
export default function HeroStats() {
  const reduced = useReducedMotion();
  const ready = useRouteReady();

  return (
    <Motion.div
      className="hero-stats relative w-full grid grid-cols-2 lg:grid-cols-4"
      initial={reduced ? false : { opacity: 0, y: 30 }}
      whileInView={ready ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-label="SWAM at a glance"
    >
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="hero-stat relative flex flex-col items-center text-center px-4 sm:px-8 pt-6 sm:pt-9 pb-3 sm:pb-4"
        >
          <div className="swam-numeral text-white text-[2.2rem] sm:text-5xl lg:text-[3.4rem] whitespace-nowrap">
            <CountUp value={stat.value} decimals={stat.decimals} start={ready} delay={0.2 + i * 0.1} />
            <span className="text-gold-300 text-[0.42em] ml-1 align-top relative top-[0.28em]">{stat.suffix}</span>
          </div>
          <div className="mt-4 sm:mt-5">
            <span className="text-[9.5px] sm:text-[10.5px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.26em] text-slate-200/85 leading-snug">
              {stat.label}
            </span>
          </div>
        </div>
      ))}
    </Motion.div>
  );
}
