import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../Common/Luxe/ease";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";

/**
 * Editorial project card shared across All Projects, Ongoing and Completed views.
 * Same design as the home page collection cards; the brochure lives on each project's own page.
 */
/* Older entries are stored in capitals: set them in title case to suit the serif */
const displayCase = (text = "") =>
  text
    .split(", ")
    .map((part) =>
      part === part.toUpperCase() ? part.toLowerCase().replace(/\b\p{L}/gu, (c) => c.toUpperCase()) : part
    )
    .join(", ");

const ProjectCard = forwardRef(function ProjectCard({ project, index = 0 }, ref) {
  const reduced = useReducedMotion();
  const detailPath = project.slug === "signet" ? "/signet" : `/projects/${project.slug}`;
  const hasDetails = project.details !== false;
  const ongoing = project.status === "ongoing";
  const Card = hasDetails ? Link : "div";
  const cardProps = hasDetails ? { to: detailPath } : {};

  return (
    <Motion.article
      ref={ref}
      layout
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: EASE, delay: reduced ? 0 : (index % 3) * 0.1 }}
    >
      <Card className="featured-card" {...cardProps}>
        <div className="featured-media">
          <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
        </div>
        <div className="featured-shade" aria-hidden="true" />

        <div className="featured-top">
          <span className="featured-status">
            <span className="featured-status-dot" aria-hidden="true" />
            {ongoing ? "Ongoing" : "Completed"}
          </span>
          {project.completedYear && <span className="featured-index">{project.completedYear}</span>}
        </div>

        <div className="featured-body">
          <p className="featured-kicker">{project.category ?? "Delivered landmark"}</p>
          <h3>{displayCase(project.title)}</h3>
          {project.description && (
            <div className="featured-reveal">
              <div>
                <p className="featured-desc">{project.description}</p>
              </div>
            </div>
          )}
          <div className="featured-footer">
            <span className="featured-location">
              <FiMapPin aria-hidden="true" />
              <span>{displayCase(project.location)}</span>
            </span>
            {hasDetails && (
              <span className="featured-cta">
                <span>Explore</span>
                <span className="featured-arrow" aria-hidden="true">
                  <FiArrowUpRight />
                </span>
              </span>
            )}
          </div>
        </div>
      </Card>
    </Motion.article>
  );
});

export default ProjectCard;
