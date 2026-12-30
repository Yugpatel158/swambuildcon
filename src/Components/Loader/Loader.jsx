import { motion as Motion } from "framer-motion";
import "./Loader.css";

const SILK = [0.22, 1, 0.36, 1];
/* Long, soft settle: quick to start, very gentle to land */
const GLIDE = [0.16, 1, 0.3, 1];

/**
 * Splash: the SWAM mark opens from its centre, then the page name rises letter by letter in
 * Cormorant beneath it, with the last word in italic. One panel only: on exit the composition
 * lifts away and the panel dissolves into the page, so nothing appears behind it.
 */
export default function Loader({ duration = 1500, pageName = "Home" }) {
  const pace = duration < 1300 ? 0.62 : 1;
  const t = (d, delay = 0) => ({ duration: d * pace, delay: delay * pace, ease: GLIDE });

  const words = pageName.split(" ");
  const total = pageName.replace(/\s/g, "").length;
  /* The whole name always lands within the same window, however long it is */
  const stagger = (Math.min(0.04, 0.4 / Math.max(1, total)) * pace);
  let n = 0;

  return (
    <Motion.div
      className="splash"
      role="status"
      aria-label={`Opening ${pageName}`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0.18 } }}
    >
      <Motion.div
        className="splash-light"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6 * pace, ease: "easeOut" }}
      />
      <div className="splash-grain" aria-hidden="true" />

      <Motion.div
        className="splash-stage"
        exit={{ opacity: 0, y: -14, transition: { duration: 0.55, ease: SILK } }}
      >
        <Motion.div
          className="splash-mark"
          initial={{ opacity: 0, scale: 0.97, clipPath: "inset(0 50% 0 50%)" }}
          animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0% 0 0%)" }}
          transition={t(1.1, 0.05)}
        >
          <img src="/brand/swam-logo-white.png" alt="SWAM Buildcon" width={964} height={271} />
          <span
            className="splash-mark-shine"
            aria-hidden="true"
            style={{ animationDuration: `${1.5 * pace}s`, animationDelay: `${0.75 * pace}s` }}
          />
        </Motion.div>

        <h2 className="splash-name" aria-hidden="true">
          {words.map((word, wi) => (
            <span key={wi} className={`splash-word ${words.length > 1 && wi === words.length - 1 ? "is-accent" : ""}`}>
              {Array.from(word).map((ch, ci) => {
                const delay = 0.32 * pace + n++ * stagger;
                return (
                  <span key={ci} className="splash-char-mask">
                    <Motion.span
                      className="splash-char"
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{ y: { duration: 0.95 * pace, delay, ease: GLIDE }, opacity: { duration: 0.6 * pace, delay, ease: "easeOut" } }}
                    >
                      {ch}
                    </Motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h2>
      </Motion.div>
    </Motion.div>
  );
}
