import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// Former light sections are now blue (dark) surfaces, so only an explicit opt-in counts as light.
const LIGHT_SURFACE_SELECTOR = "[data-surface='light']";

/**
 * Returns true while any light-themed section covers the viewport y coordinate.
 * Caches section nodes per route and throttles updates via requestAnimationFrame.
 */
export function useLightSurface(probeY = 36) {
  const [onLightSurface, setOnLightSurface] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll(LIGHT_SURFACE_SELECTOR));
    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      let overLight = false;
      for (let i = 0; i < sections.length; i += 1) {
        const rect = sections[i].getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          overLight = true;
          break;
        }
      }
      setOnLightSurface((prev) => (prev === overLight ? prev : overLight));
    };

    const scheduleCheck = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, [probeY, pathname]);

  return onLightSurface;
}
