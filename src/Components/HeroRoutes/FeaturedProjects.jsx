import { motion as Motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { projectsData } from "../OtherRoutes/Projects/projectsData";
import { MaskHeading, Reveal } from "../Common/Luxe/Luxe";

export default function FeaturedProjects() {
  const reduced = useReducedMotion();
  const projects = projectsData.filter(p => p.status === "ongoing").slice(0, 3);
  return <section className="featured-luxury" aria-label="The SWAM collection">
    <div className="featured-inner">
      <div className="featured-heading">
        <div className="lx-heading">
          <Reveal className="swam-eyebrow" y={12}><span className="swam-eyebrow-rule" />The SWAM collection</Reveal>
          <MaskHeading lines={["Distinctive spaces."]} accent="Enduring value." className="lx-h-lg" delay={0.08} />
        </div>
        <Link to="/projects" className="featured-all">
          <span>Explore all projects</span>
          <span className="featured-all-icon" aria-hidden="true"><FiArrowUpRight /></span>
        </Link>
      </div>
      <div className="featured-grid">
        {projects.map((project, i) => <Motion.article key={project.slug} initial={reduced ? false : { opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: reduced ? 0 : i * .12 }}>
          <Link className="featured-card" to={project.slug === "signet" ? "/signet" : `/projects/${project.slug}`}>
            <div className="featured-media">
              <Motion.div className="featured-zoom" initial={reduced ? false : { scale: 1.1 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: .2 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: reduced ? 0 : i * .12 }}>
                <img src={project.image} alt={project.title} loading="lazy" decoding="async"/>
              </Motion.div>
            </div>
            <div className="featured-shade" aria-hidden="true" />
            <div className="featured-top">
              <span className="featured-status"><span className="featured-status-dot" aria-hidden="true" />Ongoing</span>            </div>
            <div className="featured-body">
              <p className="featured-kicker">{project.category}</p>
              <h3>{project.title}</h3>
              {project.description && <div className="featured-reveal"><div><p className="featured-desc">{project.description}</p></div></div>}
              <div className="featured-footer">
                <span className="featured-location"><FiMapPin aria-hidden="true" /><span>{project.location}</span></span>
                <span className="featured-cta">
                  <span>Explore</span>
                  <span className="featured-arrow" aria-hidden="true"><FiArrowUpRight /></span>
                </span>
              </div>
            </div>
          </Link>
        </Motion.article>)}
      </div>
    </div>
  </section>;
}
