import { MaskHeading, ParallaxMedia, Reveal } from "../../Common/Luxe/Luxe";

/** About · Mission: imagery left, copy right (mirrors Vision) */
const OurMission = () => (
  <section className="lx-section lx-section-deep lx-glow" style={{ "--glow-x": "8%", "--glow-y": "60%" }}>
    <div className="lx-container split split-reverse">
      <ParallaxMedia
        src="/Img/Swam symphony  Dhruvin sir_page-0004.jpg"
        alt="Swam Symphony rising above landscaped grounds"
        className="split-media"
        strength={7}
        radius={22}
      />
      <div className="split-copy">
        <Reveal className="swam-eyebrow" y={12}>
          <span className="swam-eyebrow-rule" />
          Our mission
        </Reveal>
        <MaskHeading lines={["Innovative real estate."]} accent="Lasting value." className="lx-h-md" delay={0.08} />
        <Reveal delay={0.2}>
          <p className="lx-lead">
            To create exceptional living and commercial spaces that stand the test of time: high-quality, innovative
            and sustainable, enhancing the lives of our clients and communities.
          </p>
          <p className="lx-body split-body">
            With a rigorous focus on integrity, craftsmanship and customer satisfaction, we set new benchmarks in
            urban residential planning for every family we serve.
          </p>
        </Reveal>
      </div>
    </div>
  </section>
);

export default OurMission;
