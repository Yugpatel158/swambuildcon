import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { MaskHeading, Reveal, RevealGroup, RevealItem } from "../../Common/Luxe/Luxe";

const specs = [
  { value: "3 & 4 BHK", label: "Sky residences" },
  { value: "20", label: "Curated amenities" },
  { value: "New Ranip", label: "Ahmedabad North" },
];

/** Home · Signet spotlight: a cinematic full-bleed scene */
const OnlyText = () => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.55], [1.18, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={ref} className="spotlight">
      <Motion.div className="spotlight-media" style={reduced ? undefined : { scale, y }}>
        <img src="/Images/SignteImages/1.jpeg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      </Motion.div>
      <div className="spotlight-grade" aria-hidden="true" />

      <div className="lx-container spotlight-inner">
        <Reveal className="swam-eyebrow" y={12}>
          <span className="swam-eyebrow-rule" />
          Signature development · Signet
          <span className="swam-eyebrow-rule" />
        </Reveal>
        <MaskHeading lines={["A signature of"]} accent="refined living" className="lx-h-xl" delay={0.1} />
        <Reveal as="p" className="lx-lead spotlight-lead" delay={0.25}>
          Thoughtfully planned 3 &amp; 4 BHK luxury residences tailored to modern family living, with serene
          architecture in New Ranip, Ahmedabad North.
        </Reveal>

        <RevealGroup className="spotlight-specs" stagger={0.12}>
          {specs.map((s) => (
            <RevealItem key={s.label} className="spotlight-spec">
              <span className="lx-num">{s.value}</span>
              <span className="lx-label">{s.label}</span>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.2}>
          <Link to="/signet" className="swam-btn-primary px-8 py-4 text-xs sm:text-[12.5px] rounded-full group">
            <span>Explore Signet</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default OnlyText;
