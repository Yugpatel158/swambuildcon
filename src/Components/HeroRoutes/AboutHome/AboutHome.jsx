import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { MaskHeading, ParallaxMedia, Reveal, RevealGroup, RevealItem } from "../../Common/Luxe/Luxe";

const values = ["Prime strategic locations", "Uncompromising build quality", "Modern architectural design", "Transparent legal process"];

/** Home · About: an editorial spread, layered imagery against the brand story */
const AboutHome = () => (
  <section className="lx-section lx-glow about-home" style={{ "--glow-x": "85%", "--glow-y": "20%", "--glow-x2": "8%", "--glow-y2": "92%" }}>
    <div className="lx-container about-home-grid">
      <div className="about-home-copy">
        <Reveal className="swam-eyebrow" y={12}>
          <span className="swam-eyebrow-rule" />
          About SWAM
        </Reveal>
        <MaskHeading lines={["Transforming homes"]} accent="into works of art" className="lx-h-md" delay={0.08} />

        <Reveal delay={0.2}>
          <p className="lx-lead">
            SWAM stands for experience, expertise and excellence: building strong, reliable structures with
            quality craftsmanship and lasting performance.
          </p>
          <p className="lx-body about-home-body">
            Driven by our mission, we deliver innovative, sustainable real estate that enhances communities and
            everyday living, and shapes iconic, future-ready spaces across Ahmedabad.
          </p>
        </Reveal>

        <RevealGroup as="ul" className="lx-values about-home-values" stagger={0.08}>
          {values.map((v, i) => (
            <RevealItem as="li" key={v}>
              <span className="lx-num">{String(i + 1).padStart(2, "0")}</span>
              <span>{v}</span>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <Link to="/about" className="lx-link">
            Discover our story
            <span className="lx-link-icon" aria-hidden="true">
              <FiArrowRight />
            </span>
          </Link>
        </Reveal>
      </div>

      <div className="about-home-art">
        <ParallaxMedia
          src="/Images/AboutHomeImage.jpeg"
          alt="SWAM residences at dusk, set in landscaped gardens"
          className="about-home-main"
          strength={6}
          radius={22}
        />
        <ParallaxMedia
          src="/Img/Shypram HightsDHRUVIN SIR_page-0011.jpg"
          alt="A SWAM living room with city views"
          className="about-home-inset"
          strength={10}
          radius={18}
        />
        <Reveal className="about-home-caption lx-label" delay={0.3}>
          Residences · Ahmedabad
        </Reveal>
      </div>
    </div>
  </section>
);

export default AboutHome;
