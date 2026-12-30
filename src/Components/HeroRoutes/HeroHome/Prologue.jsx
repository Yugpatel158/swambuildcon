import { useEffect, useRef, useState } from "react";
import { animate, motion as Motion, useMotionTemplate, useMotionValue, useTransform } from "framer-motion";
import { setScrollLocked } from "../../../hooks/smoothScroll";

const LOGO_RATIO = 271 / 964;
const SILK = [0.22, 1, 0.36, 1];
const IRIS = [0.6, 0, 0.25, 1];
/* Vertical centre of the mark, as a fraction of the viewport */
const CY = 0.47;

/**
 * Opening: a navy veil with the SWAM mark cut out of it, so the live drone footage plays inside the
 * letterforms. After a short hold the mark eases forward from its centre while the veil opens outward
 * from the middle of the logo, so the hero blooms out of the letters evenly. Only the veil moves.
 */
export default function Prologue({ onReveal, onDone }) {
  const [size] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const { w: vw, h: vh } = size;
  const w0 = vw < 768 ? vw * 0.72 : Math.min(720, Math.max(320, vw * 0.4));
  const h0 = w0 * LOGO_RATIO;

  const flight = useMotionValue(0);
  const cover = useMotionValue(1);
  /* The mark grows a little, always about its own centre */
  const width = useTransform(flight, (t) => w0 * (1 + 0.22 * t));
  const heightPx = useTransform(width, (w) => w * LOGO_RATIO);
  const left = useTransform(width, (w) => vw / 2 - w / 2);
  const top = useTransform(heightPx, (h) => vh * CY - h / 2);
  const maskSize = useMotionTemplate`${width}px ${heightPx}px, 100% 100%`;
  const maskPosition = useMotionTemplate`${left}px ${top}px, 0px 0px`;
  const sheenSize = useMotionTemplate`${width}px ${heightPx}px`;
  const sheenPosition = useMotionTemplate`${left}px ${top}px`;
  const sheen = useTransform(flight, [0, 0.3], [1, 0]);
  /* Iris: a soft-edged opening that spreads from the centre of the mark to the corners */
  const irisInner = useTransform(flight, (t) => t * 160 - 50);
  const irisOuter = useTransform(flight, (t) => t * 160);
  const iris = useMotionTemplate`radial-gradient(ellipse at 50% ${CY * 100}%, transparent ${irisInner}%, #000 ${irisOuter}%)`;

  const [caption, setCaption] = useState("hidden");
  const flying = useRef(false);
  const callbacks = useRef({ onReveal, onDone });
  useEffect(() => {
    callbacks.current = { onReveal, onDone };
  });

  useEffect(() => {
    setScrollLocked(true);
    const timers = [];
    const controls = [];
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      setScrollLocked(false);
      callbacks.current.onDone?.();
    };

    const fly = () => {
      if (flying.current) return;
      flying.current = true;
      setCaption("gone");
      timers.forEach(clearTimeout);
      controls.push(animate(cover, 0, { duration: 0.4, ease: SILK }));
      controls.push(animate(flight, 1, { duration: 1.6, ease: IRIS, onComplete: finish }));
      timers.push(setTimeout(() => callbacks.current.onReveal?.(), 650));
    };

    /* Letters fill with footage, the caption settles, then the flight */
    controls.push(animate(cover, 0, { duration: 1.3, ease: SILK, delay: 0.25 }));
    timers.push(setTimeout(() => setCaption((c) => (c === "hidden" ? "shown" : c)), 850));
    timers.push(setTimeout(fly, 2300));

    const skip = () => fly();
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      timers.forEach(clearTimeout);
      controls.forEach((c) => c.stop());
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      setScrollLocked(false);
    };
  }, [cover, flight]);

  return (
    <div className="prologue" role="presentation" aria-hidden="true">
      <Motion.div className="prologue-iris" style={{ WebkitMaskImage: iris, maskImage: iris }}>
        <Motion.div
          className="prologue-veil"
          style={{ WebkitMaskSize: maskSize, maskSize, WebkitMaskPosition: maskPosition, maskPosition }}
        />
      </Motion.div>
      <Motion.div
        className="prologue-sheen"
        style={{ opacity: sheen, backgroundSize: sheenSize, backgroundPosition: sheenPosition }}
      />
      <Motion.div className="prologue-cover" style={{ opacity: cover }} />
      <Motion.p
        className="prologue-caption"
        style={{ top: vh * CY + h0 / 2 + Math.max(28, h0 * 0.32) }}
        initial={{ opacity: 0, y: 10 }}
        animate={caption === "shown" ? { opacity: 1, y: 0 } : caption === "gone" ? { opacity: 0, y: -6 } : { opacity: 0, y: 10 }}
        transition={{ duration: caption === "shown" ? 0.9 : 0.35, ease: SILK }}
      >
        Ahmedabad <span>·</span> Since 2003
      </Motion.p>
    </div>
  );
}
