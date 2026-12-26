import { useLayoutEffect } from "react";
import Lenis from "lenis";

/**
 * Site-wide smooth scrolling (Lenis): wheel and trackpad input glide with a soft,
 * weighted ease-out; touch devices keep their native momentum scrolling.
 * Disabled for users who prefer reduced motion.
 */
let instance = null;

export const getLenis = () => instance;

export function useSmoothScroll() {
  // Layout effect so the instance exists before any child's passive effects run
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out: quick response, long silky settle
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
      anchors: true, // in-page #links glide too
      autoRaf: true,
    });
    instance = lenis;

    return () => {
      lenis.destroy();
      instance = null;
    };
  }, []);
}

/** Jump to the top instantly (route changes), cancelling any glide still in progress */
export function scrollToTopInstant() {
  if (instance) instance.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

/** Pause / resume smooth scrolling (e.g. while a modal or the splash is open) */
export function setScrollLocked(locked) {
  if (!instance) return;
  if (locked) instance.stop();
  else instance.start();
}
