import { motion as Motion } from "framer-motion";
import "./Loader.css";

const curtainEase = [0.76, 0, 0.24, 1];
const silkEase = [0.22, 1, 0.36, 1];

/**
 * Frontispiece splash — the logo
 * resolves from a soft blur with a metallic glint, ruled ornaments open and the
 * page name rises in italic serif. Exits as a layered two-panel curtain.
 */
export default function Loader({ duration = 1500, pageName = "Home" }) {
  const durationSec = Math.max(0.65, duration / 1000);
  const pace = duration < 1100 ? 0.58 : 1;
  const t = (d, delay = 0) => ({ duration: d * pace, delay: delay * pace, ease: silkEase });
  const quickFade = { opacity: 0, transition: { duration: 0.25 } };

  return (
    <Motion.div
      className="luxury-splash"
      role="status"
      aria-label={`Opening ${pageName}`}
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.95, ease: curtainEase, delay: 0.1 } }}
    >
      <Motion.div className="splash-front" exit={{ y: "-100%", transition: { duration: 0.85, ease: curtainEase } }}>
        {/* Atmosphere: slow cinematic settle */}
        <Motion.div
          className="splash-atmosphere"
          aria-hidden="true"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: durationSec * 1.4, ease: silkEase }}
        />
        <div className="splash-grain" aria-hidden="true" />

        <Motion.div className="splash-center" exit={{ opacity: 0, y: -24, transition: { duration: 0.38, ease: silkEase } }}>
          {/* Soft light behind emblem */}
          <Motion.span
            className="splash-halo"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={t(1.2, 0.15)}
          />

          <Motion.div
            className="splash-logo"
            initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={t(0.95, 0.2)}
          >
            <img src="/brand/swam-logo-white.png" alt="SWAM Buildcon" width={964} height={271} />
            <span
              className="splash-logo-shine"
              aria-hidden="true"
              style={{ animationDuration: `${1.4 * pace}s`, animationDelay: `${0.55 * pace}s` }}
            />
          </Motion.div>

          {/* Ruled ornament */}
          <div className="splash-ornament" aria-hidden="true">
            <Motion.span className="splash-rule splash-rule--l" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={t(0.9, 0.42)} />
            <Motion.span
              className="splash-diamond"
              initial={{ opacity: 0, scale: 0, rotate: 45 }}
              animate={{ opacity: 1, scale: 1, rotate: 45 }}
              transition={t(0.6, 0.38)}
            />
            <Motion.span className="splash-rule splash-rule--r" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={t(0.9, 0.42)} />
          </div>

          <div className="splash-title-mask">
            <Motion.h2 className="splash-title" initial={{ y: "115%" }} animate={{ y: "0%" }} transition={t(0.9, 0.5)}>
              {pageName}
            </Motion.h2>
          </div>
        </Motion.div>

        {/* Quiet caption */}
        <Motion.p
          className="splash-caption"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={quickFade}
          transition={t(0.8, 0.55)}
        >
          Design <span>·</span> Craft <span>·</span> Living
        </Motion.p>

        {/* Edge progress hairline */}
        <Motion.span
          className="splash-progress"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: durationSec * 0.92, ease: [0.45, 0, 0.15, 1] }}
        />
      </Motion.div>
    </Motion.div>
  );
}
