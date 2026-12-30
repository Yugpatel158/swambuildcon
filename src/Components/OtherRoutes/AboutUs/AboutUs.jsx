import CommonHeader from "../CommonHeader/CommonHeader";
import OurVision from "../OurVision/OurVision";
import OurMission from "../OurMission/OurMission";
import OurHistory from "../OurHistory/OurHistory";
import { Reveal, RevealGroup, RevealItem } from "../../Common/Luxe/Luxe";
import "./AboutUs.css";

const facts = [
  { value: "2003", label: "Our first development" },
  { value: "15", label: "Landmark developments" },
  { value: "7", label: "Neighbourhoods across Ahmedabad" },
];

const AboutUs = () => (
  <div id="AboutUsContainer">
    <CommonHeader
      title="Transforming your space"
      accent="with excellence"
      intro="Two decades of building homes that hold their value, and their beauty, for generations."
      backgroundImage="/Img/Shypram HightsDHRUVIN SIR_page-0014.jpg"
      pageName="About us"
      breadcrumb={[
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
      ]}
    />

    {/* Statement */}
    <section className="lx-section lx-section-tight">
      <div className="lx-container lx-container-narrow statement">
        <Reveal as="p" className="statement-text">
          Since 2003, SWAM Buildcon has shaped Ahmedabad&rsquo;s neighbourhoods with residences built on
          engineering discipline, honest process and <em>quiet, lasting luxury</em>.
        </Reveal>
        <RevealGroup className="statement-facts" stagger={0.12}>
          {facts.map((f) => (
            <RevealItem key={f.label} className="statement-fact">
              <span className="lx-num">{f.value}</span>
              <span className="lx-label">{f.label}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>

    <OurVision />
    <OurMission />
    <OurHistory />
  </div>
);

export default AboutUs;
