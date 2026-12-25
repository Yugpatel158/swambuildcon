import { motion as Motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { projectsData } from "../OtherRoutes/Projects/projectsData";

export default function FeaturedProjects() {
  const reduced = useReducedMotion();
  const projects = projectsData.filter(p => p.status === "ongoing").slice(0, 3);
  return <section className="featured-luxury" aria-labelledby="featured-title">
    <div className="featured-inner">
      <div className="featured-heading">
        <div>
          <p className="featured-eyebrow"><span className="featured-eyebrow-rule" aria-hidden="true" />The SWAM collection</p>
          <h2 id="featured-title">Distinctive spaces.<br/><em>Enduring value.</em></h2>
        </div>
        <Link to="/projects" className="featured-all">
          <span>Explore all projects</span>
          <span className="featured-all-icon" aria-hidden="true"><FiArrowUpRight /></span>
        </Link>
      </div>
      <div className="featured-grid">
        {projects.map((project, i) => <Motion.article key={project.slug} initial={reduced ? false : { opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: reduced ? 0 : i * .12 }}>
          <Link className="featured-card" to={project.slug === "signet" ? "/signet" : `/projects/${project.slug}`}>
            <div className="featured-image">
              <Motion.div className="featured-zoom" initial={reduced ? false : { scale: 1.14 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: .2 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: reduced ? 0 : i * .12 }}>
                <img src={project.image} alt={project.title} loading="lazy" decoding="async"/>
              </Motion.div>
              <div className="featured-image-scrim" aria-hidden="true" />
              <span className="featured-status"><span className="featured-status-dot" aria-hidden="true" />Ongoing</span>
            </div>
            <div className="featured-info">
              <div className="featured-category">
                <span className="featured-category-line" aria-hidden="true" />
                <p className="featured-eyebrow">{project.category}</p>
              </div>
              <h3>{project.title}</h3>
              {project.description && <p className="featured-desc">{project.description}</p>}
              <div className="featured-footer">
                <span className="featured-location"><FiMapPin aria-hidden="true" /> {project.location}</span>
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
