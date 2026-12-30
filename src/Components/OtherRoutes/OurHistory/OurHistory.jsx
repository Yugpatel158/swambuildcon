import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import OurHistoryData from "./OurHisoryInfo";
import { projectsData } from "../Projects/projectsData";
import { MaskHeading, Reveal } from "../../Common/Luxe/Luxe";
import { EASE } from "../../Common/Luxe/ease";
import { getLenis } from "../../../hooks/smoothScroll";

/* Stored in capitals with bracketed locations: set it in title case, first bracket only */
const titleCase = (text = "") =>
  text
    .trim()
    .toLowerCase()
    .replace(/\b\p{L}/gu, (c) => c.toUpperCase());
const placeOf = (location = "") => {
  const m = location.match(/\(([^)]+)\)/);
  return titleCase(m ? m[1] : location);
};
const key = (s = "") => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const statusOf = (title) => (projectsData.find((x) => key(x.title) === key(title))?.status === "ongoing" ? "Ongoing" : "Delivered");

const ENTRIES = OurHistoryData.map((it) => ({
  year: it.date,
  title: titleCase(it.title),
  place: placeOf(it.location),
  units: it.unitSummary || "50+",
  status: statusOf(it.title),
}));
const COUNT = ENTRIES.length;
const pad = (n) => String(n).padStart(2, "0");

const INTRO =
  "From luxury bungalows to high-rise communities across Ahmedabad, our trajectory reflects sustained trust, engineering discipline and architectural prestige.";

/* ───────────── Desktop: pinned chronicle ───────────── */

/** A year set on rolling digit wheels, like a precision counter */
function Odometer({ value, className = "" }) {
  return (
    <span className={`odo ${className}`} role="img" aria-label={value}>
      {value.split("").map((ch, i) => (
        <span className="odo-col" key={i} aria-hidden="true">
          <Motion.span
            className="odo-strip"
            initial={false}
            animate={{ y: `${-Number(ch) * 10}%` }}
            transition={{ type: "spring", stiffness: 95, damping: 21, mass: 1 }}
          >
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n}>{n}</span>
            ))}
          </Motion.span>
        </span>
      ))}
    </span>
  );
}

const slide = {
  enter: (dir) => ({ y: dir > 0 ? "105%" : "-105%", opacity: 0 }),
  center: { y: "0%", opacity: 1, transition: { duration: 0.75, ease: EASE } },
  exit: (dir) => ({ y: dir > 0 ? "-105%" : "105%", opacity: 0, transition: { duration: 0.5, ease: EASE } }),
};

function Swap({ id, dir, className, children }) {
  return (
    <AnimatePresence mode="popLayout" initial={false} custom={dir}>
      <Motion.span key={id} className={className} custom={dir} variants={slide} initial="enter" animate="center" exit="exit">
        {children}
      </Motion.span>
    </AnimatePresence>
  );
}

/** Left: the rolling year and the project name */
function Now({ index, dir }) {
  const e = ENTRIES[index];
  return (
    <div className="chron-now">
      <Odometer value={e.year} className="chron-year" />
      <span className="chron-mask">
        <Swap id={`${e.year}-${e.title}`} dir={dir} className="chron-title">
          {e.title}
        </Swap>
      </span>
    </div>
  );
}

/** Middle: the current entry's particulars */
function Facts({ index, dir }) {
  const e = ENTRIES[index];
  const rows = [
    { label: "Location", value: e.place },
    { label: "Residences", value: `${e.units} homes` },
    { label: "Status", value: e.status },
  ];
  return (
    <dl className="chron-facts">
      {rows.map((r) => (
        <div key={r.label} className="chron-fact">
          <dt className="lx-label">{r.label}</dt>
          <dd className="chron-mask">
            <Swap id={`${r.label}-${r.value}`} dir={dir} className="chron-fact-value">
              {r.value}
            </Swap>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* Remember which way the index moved, so the wheels and titles turn the right way */
function useDirectional() {
  const [state, setState] = useState({ index: 0, dir: 1 });
  const set = useCallback((i) => setState((s) => (s.index === i ? s : { index: i, dir: i > s.index ? 1 : -1 })), []);
  return [state, set];
}

const ROW = 58;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (t) => t * t * (3 - 2 * t);
/* Scroll → position along the list: hold on each entry, then glide to the next */
const HOLD = 0.4;
const toPosition = (v) => {
  const t = clamp01(v) * (COUNT - 1);
  const i = Math.floor(t);
  const g = clamp01((t - i - HOLD) / (1 - HOLD * 2));
  return Math.min(COUNT - 1, i + smooth(g));
};

/** Right: one row of the line-and-dot timeline */
function TimelineRow({ e, i, pos, index, onJump }) {
  const opacity = useTransform(pos, (p) => Math.max(0.18, 1 - Math.abs(i - p) * 0.24));
  const scale = useTransform(pos, (p) => 1 + 0.08 * Math.max(0, 1 - Math.abs(i - p)));
  const active = i === index;
  const state = active ? "is-active" : i < index ? "is-passed" : "";
  return (
    <Motion.li style={{ opacity }}>
      <button
        type="button"
        className={`chron-row ${state}`}
        onClick={() => onJump(i)}
        aria-current={active ? "true" : undefined}
        tabIndex={Math.abs(i - index) <= 3 ? 0 : -1}
      >
        <span className="chron-dot" aria-hidden="true" />
        <span className="chron-stub" aria-hidden="true" />
        <Motion.span className="chron-row-text" style={{ scale }}>
          <span className="chron-row-year">{e.year}</span>
          <span className="chron-row-title">{e.title}</span>
        </Motion.span>
      </button>
    </Motion.li>
  );
}

function Chronicle() {
  const sectionRef = useRef(null);
  const [{ index, dir }, setIndex] = useDirectional();
  const [step] = useState(() => Math.round(Math.min(260, Math.max(190, window.innerHeight * 0.26))));
  const [rowsAbove] = useState(() => (window.innerHeight >= 860 ? 3 : 2));
  const distance = (COUNT - 1) * step;
  /* The line carries on past the first and last dots to the edges of the window */
  const tail = (rowsAbove + 1) * ROW;

  const scrollToEntry = (i, duration = 1.4) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + (i / (COUNT - 1)) * distance + 1;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(top, { duration });
    else window.scrollTo({ top, behavior: "smooth" });
  };

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const target = useTransform(scrollYProgress, toPosition);
  const pos = useSpring(target, { stiffness: 90, damping: 24, mass: 0.8 });
  const listY = useTransform(pos, (p) => (rowsAbove - p) * ROW);
  const litHeight = useTransform(pos, (p) => Math.max(0, p) * ROW);
  useMotionValueEvent(pos, "change", (p) => setIndex(Math.round(p)));

  /* Detent: if scrolling pauses mid-glide, ease to the nearest entry */
  const idle = useRef(0);
  useEffect(() => () => clearTimeout(idle.current), []);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    clearTimeout(idle.current);
    if (v <= 0 || v >= 1) return;
    idle.current = setTimeout(() => {
      const t = v * (COUNT - 1);
      const f = t - Math.floor(t);
      if (f > HOLD - 0.02 && f < 1 - HOLD + 0.02) scrollToEntry(Math.round(t), 0.7);
    }, 240);
  });

  return (
    <section
      ref={sectionRef}
      className="chron lx-section-deep"
      style={{ height: `calc(100svh + ${distance}px)` }}
      aria-label="SWAM developments by year"
    >
      <div className="chron-frame">
        <div className="lx-container chron-head">
          <div className="lx-heading">
            <Reveal className="swam-eyebrow" y={12}>
              <span className="swam-eyebrow-rule" />
              Our proven journey
            </Reveal>
            <MaskHeading lines={["Over two decades of"]} accent="landmark developments" className="lx-h-md" delay={0.08} />
          </div>
          <Reveal as="p" className="chron-intro" delay={0.2}>
            {INTRO}
          </Reveal>
        </div>

        <div className="lx-container chron-stage">
          <Now index={index} dir={dir} />
          <Facts index={index} dir={dir} />

          <div
            className="chron-index"
            style={{ "--row": `${ROW}px`, "--focus": `${rowsAbove * ROW}px`, height: ROW * (rowsAbove * 2 + 1) }}
          >
            <span className="chron-bead" aria-hidden="true" />
            <Motion.ol className="chron-list" style={{ y: listY }}>
              <span className="chron-tail is-start" aria-hidden="true" style={{ top: ROW / 2 - tail, height: tail }} />
              <span className="chron-tail is-end" aria-hidden="true" style={{ top: ROW / 2 + (COUNT - 1) * ROW, height: tail }} />
              <span className="chron-line" aria-hidden="true" style={{ top: ROW / 2, height: (COUNT - 1) * ROW }}>
                <Motion.span className="chron-line-lit" style={{ height: litHeight }} />
              </span>
              {ENTRIES.map((e, i) => (
                <TimelineRow key={`${e.year}-${e.title}`} e={e} i={i} pos={pos} index={index} onJump={scrollToEntry} />
              ))}
            </Motion.ol>
          </div>
        </div>

        <div className="lx-container chron-foot">
          <span className="chron-count" aria-live="polite">
            <em>{pad(index + 1)}</em> / {pad(COUNT)}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Phones and reduced motion: vertical line-and-dot timeline ───────────── */

/* Where the line's light sits on screen (from the top): entries "arrive" as they cross it */
const LIGHT = 55;

function Entry({ e, i, active, onReach, reduced }) {
  const ref = useRef(null);
  const reached = useInView(ref, { margin: `100000px 0px -${100 - LIGHT}% 0px` });
  useEffect(() => {
    onReach(i, reduced || reached);
  }, [i, reached, reduced, onReach]);
  const state = active ? "is-active" : reduced || reached ? "is-reached" : "";

  return (
    <li ref={ref} className={`tl-item ${state}`}>
      <span className="tl-dot" aria-hidden="true" />
      <Motion.div
        className="tl-body"
        initial={reduced ? false : { opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.85, ease: EASE }}
      >
        <div className="tl-top">
          <span className="tl-year">{e.year}</span>
          <span className={`tl-status ${e.status === "Ongoing" ? "is-ongoing" : ""}`}>{e.status}</span>
        </div>
        <h3 className="tl-title">{e.title}</h3>
        <p className="tl-meta">
          {e.place} <span aria-hidden="true">·</span> {e.units} units
        </p>
      </Motion.div>
    </li>
  );
}

function VerticalTimeline() {
  const reduced = useReducedMotion();
  const listRef = useRef(null);
  /* The line runs from the first dot to the last; faded tails lead in and out */
  const [span, setSpan] = useState(null);
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    const measure = () => {
      const dots = list.querySelectorAll(".tl-dot");
      if (!dots.length) return;
      const base = list.getBoundingClientRect().top;
      const center = (el) => {
        const r = el.getBoundingClientRect();
        return r.top + r.height / 2 - base;
      };
      const top = center(dots[0]);
      const height = center(dots[dots.length - 1]) - top;
      setSpan((s) => (s && Math.abs(s.top - top) < 0.5 && Math.abs(s.height - height) < 0.5 ? s : { top, height }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, []);
  const { scrollYProgress } = useScroll({ target: listRef, offset: [`start ${LIGHT}%`, `end ${LIGHT}%`] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const beadTop = useTransform(fill, (v) => `${clamp01(v) * 100}%`);
  const beadOpacity = useTransform(fill, [0, 0.01, 0.99, 1], [0, 1, 1, 0]);

  const [latest, setLatest] = useState(-1);
  const reachedSet = useRef(new Set());
  const onReach = useCallback((i, isReached) => {
    const set = reachedSet.current;
    if (isReached) set.add(i);
    else set.delete(i);
    setLatest(set.size ? Math.max(...set) : -1);
  }, []);

  return (
    <section className="lx-section lx-section-deep tl-section" aria-label="SWAM developments by year">
      <div className="lx-container">
        <div className="lx-heading tl-head">
          <Reveal className="swam-eyebrow" y={12}>
            <span className="swam-eyebrow-rule" />
            Our proven journey
          </Reveal>
          <MaskHeading as="h2" className="lx-h lx-h-md" lines={["Over two decades of"]} accent="landmark developments" />
          <Reveal as="p" className="lx-lead" delay={0.15}>
            {INTRO}
          </Reveal>
        </div>

        <ol ref={listRef} className="tl">
          <span className="tl-line" aria-hidden="true" style={span ? { top: span.top, height: span.height, bottom: "auto" } : undefined}>
            <Motion.span className="tl-fill" style={reduced ? undefined : { scaleY: fill }} />
            {!reduced && <Motion.span className="tl-bead" style={{ top: beadTop, opacity: beadOpacity }} />}
          </span>
          {span && (
            <>
              <span className="tl-tail is-start" aria-hidden="true" style={{ top: span.top - 56, height: 56 }} />
              <span className="tl-tail is-end" aria-hidden="true" style={{ top: span.top + span.height, height: 56 }} />
            </>
          )}
          {ENTRIES.map((e, i) => (
            <Entry key={`${e.year}-${e.title}`} e={e} i={i} active={!reduced && i === latest} onReach={onReach} reduced={reduced} />
          ))}
        </ol>
      </div>
    </section>
  );
}

const desktopQuery = "(min-width: 1024px) and (min-height: 640px)";

const OurHistory = () => {
  const reduced = useReducedMotion();
  const [desktop, setDesktop] = useState(() => window.matchMedia(desktopQuery).matches);
  useEffect(() => {
    const mq = window.matchMedia(desktopQuery);
    const onChange = () => setDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return desktop && !reduced ? <Chronicle /> : <VerticalTimeline />;
};

export default OurHistory;
