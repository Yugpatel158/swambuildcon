import { MaskHeading, ParallaxMedia, Reveal, RevealGroup, RevealItem } from "../../Common/Luxe/Luxe";

const principles = [
  "Certified professionalism and engineering excellence",
  "High-grade, resilient construction materials only",
  "On-time possession, complete transparency, satisfied families",
];

/** About · Vision: copy left, imagery right */
const OurVision = () => (
  <section className="lx-section lx-glow" style={{ "--glow-x": "90%", "--glow-y": "40%" }}>
    <div className="lx-container split">
      <div className="split-copy">
        <Reveal className="swam-eyebrow" y={12}>
          <span className="swam-eyebrow-rule" />
          Our vision
        </Reveal>
        <MaskHeading lines={["A vision for"]} accent="enduring skylines" className="lx-h-md" delay={0.08} />
        <Reveal delay={0.2}>
          <p className="lx-lead">
            To be a leading force in real estate, known for architectural perfection, design innovation and the
            creation of enduring value.
          </p>
          <p className="lx-body split-body">
            We aim to transform the skyline of our communities with iconic, sustainable structures that inspire and
            enrich the lives of those who live in them.
          </p>
        </Reveal>
        <RevealGroup as="ul" className="lx-values split-list" stagger={0.1}>
          {principles.map((p, i) => (
            <RevealItem as="li" key={p}>
              <span className="lx-num">{String(i + 1).padStart(2, "0")}</span>
              <span>{p}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
      <ParallaxMedia
        src="/Img/Shypram HightsDHRUVIN SIR_page-0010.jpg"
        alt="A private balcony lounge overlooking the city at dusk"
        className="split-media"
        strength={7}
        radius={22}
      />
    </div>
  </section>
);

export default OurVision;
