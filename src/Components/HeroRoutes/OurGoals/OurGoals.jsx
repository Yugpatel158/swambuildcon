import { ParallaxMedia, Reveal, RevealGroup, RevealItem, SectionHeading } from "../../Common/Luxe/Luxe";

const pillars = [
  {
    numeral: "I.",
    title: "Our Mission",
    image: "/Images/OurMissionImage.jpeg",
    alt: "Landscaped gardens at a SWAM residence",
    text: "To create exceptional living and commercial spaces that stand the test of time: high-quality, innovative and sustainable real estate, grounded in integrity, craftsmanship and lasting value.",
  },
  {
    numeral: "II.",
    title: "Our Vision",
    image: "/Images/projectsImages/Image2.jpg",
    alt: "A SWAM tower lit at night",
    text: "To lead the regional real estate landscape through architectural elegance, structural precision and thoughtful planning, shaping modern skylines that enrich everyday living for generations.",
  },
];

const leaders = [
  { name: "Dinesh Patel", role: "Director", image: "/Images/leaders/dinesh-patel.jpg" },
  { name: "Dhruvin Patel", role: "Managing Director", image: "/Images/leaders/dhruvin-patel.jpg" },
];

/** Home · Purpose (mission & vision) and leadership */
const OurGoals = () => (
  <>
    <section className="lx-section lx-section-deep lx-glow" style={{ "--glow-x": "50%", "--glow-y": "0%" }}>
      <div className="lx-container">
        <SectionHeading
          align="center"
          eyebrow="Our purpose & ambition"
          lines={["Where quality meets"]}
          accent="long-term value"
          size="lg"
        />

        <div className="pillars">
          {pillars.map((p, i) => (
            <article key={p.title} className={`pillar ${i % 2 ? "pillar-offset" : ""}`}>
              <ParallaxMedia src={p.image} alt={p.alt} className="pillar-media" strength={8} radius={20} />
              <Reveal className="pillar-copy" delay={0.1}>
                <span className="lx-num pillar-numeral">{p.numeral}</span>
                <div>
                  <h3 className="lx-h lx-h-sm">{p.title}</h3>
                  <p className="lx-body pillar-text">{p.text}</p>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="lx-section lx-section-tight leaders-section lx-glow" style={{ "--glow-x": "90%", "--glow-y": "30%" }}>
      <div className="lx-container leaders-grid">
        <SectionHeading
          eyebrow="Executive leadership"
          lines={["The minds behind"]}
          accent="the vision"
          lead="Guiding SWAM Buildcon with decades of engineering mastery and an unwavering commitment to architectural excellence. From the first sketch to the final handover, every SWAM residence is shaped under their direct guidance, balancing structural integrity, thoughtful planning and finishes made to endure. It is this hands-on leadership that has defined our developments across Ahmedabad since 2003."
          size="md"
          className="leaders-head"
        />
        <div className="leaders">
          {leaders.map((m, i) => (
            <figure key={m.name} className="leader">
              <ParallaxMedia
                src={m.image}
                alt={`${m.name}, ${m.role}`}
                className="leader-photo"
                strength={4}
                radius={20}
                reveal
              />
              <Reveal as="figcaption" className="leader-caption" delay={0.2 + i * 0.12} y={14}>
                <span className="leader-text">
                  <span className="leader-name">{m.name}</span>
                  <span className="lx-label">{m.role}</span>
                </span>
              </Reveal>
            </figure>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default OurGoals;
