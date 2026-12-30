import { Link } from "react-router-dom";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import CommonHeader from "../CommonHeader/CommonHeader";
import { ParallaxMedia, Reveal, RevealGroup, RevealItem } from "../../Common/Luxe/Luxe";
import VideoContainer from "./VideoContainer/VideoContainer";
import FloorPlans from "./FloorPlans/FloorPlans";

const BROCHURE = "/Images/Broucher/Signet Final Brochure.pdf";

const FACTS = [
  { label: "Residences", value: "3 & 4 BHK" },
  { label: "Amenities", value: "20 curated" },
  { label: "Location", value: "New Ranip, Ahmedabad" },
  { label: "Status", value: "Ongoing" },
];

const QUALITIES = [
  "Expansive private balconies",
  "Sculptural, light-filled interiors",
  "Panoramic urban outlooks",
  "Thoughtfully planned family layouts",
];

const Signet = () => (
  <>
    <CommonHeader
      title="Signet"
      accent="New Ranip, Ahmedabad"
      intro="Innovatively designed residences with expansive balconies, where sculptural interiors and panoramic views meet everyday ease."
      backgroundImage="/Images/projectsImages/Image1.jpg"
      pageName="Signature residence"
      breadcrumb={[
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
        { name: "Signet", path: "/signet" },
      ]}
    />

    {/* The residence */}
    <section className="lx-section lx-glow" style={{ "--glow-x": "86%", "--glow-y": "18%" }}>
      <div className="lx-container detail-intro">
        <div className="detail-story">
          <Reveal className="swam-eyebrow" y={12}>
            <span className="swam-eyebrow-rule" />
            The residence
          </Reveal>
          <Reveal as="p" className="statement-text detail-statement" delay={0.1}>
            An elevated sanctuary where <em>sculptural interiors</em>, panoramic views and thoughtfully planned
            spaces blend comfort, style and everyday ease.
          </Reveal>
          <Reveal as="p" className="lx-body" delay={0.18}>
            Spacious 3 &amp; 4 BHK layouts open onto generous balconies, framed by a calm material palette and
            twenty curated lifestyle amenities.
          </Reveal>
        </div>

        <Reveal as="aside" className="detail-sheet lx-glass" delay={0.2}>
          <dl className="detail-facts">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt className="lx-label">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="detail-actions">
            <a href={BROCHURE} download="Signet_Final_Brochure.pdf" className="swam-btn-primary w-full py-3.5 px-6 rounded-full text-xs">
              <FiDownload className="w-4 h-4" />
              <span>Download brochure</span>
            </a>
            <Link to="/contact" className="swam-btn-secondary w-full py-3.5 px-6 rounded-full text-xs">
              <span>Book a private visit</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="lx-container">
        <RevealGroup as="ul" className="detail-highlights" stagger={0.1}>
          {QUALITIES.map((q, i) => (
            <RevealItem as="li" key={q}>
              <span className="lx-num">{String(i + 1).padStart(2, "0")}</span>
              <span>{q}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>

    {/* Interiors */}
    <section className="lx-section lx-section-tight" aria-label="Signet in pictures">
      <div className="lx-container signet-spread">
        <figure className="signet-frame signet-frame-main">
          <ParallaxMedia src="/Images/projectsImages/HomeCarousal3.jpeg" alt="Signet elevation" className="signet-media" />
          <figcaption className="lx-label">Elevation · Signet, New Ranip</figcaption>
        </figure>
        <figure className="signet-frame signet-frame-side">
          <ParallaxMedia src="/Images/SignteImages/2.jpeg" alt="Signet landscaped garden court" className="signet-media" />
          <figcaption className="lx-label">Landscape · Shaded garden court</figcaption>
        </figure>
      </div>
    </section>

    <VideoContainer />
    <FloorPlans />
  </>
);

export default Signet;
