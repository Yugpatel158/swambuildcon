import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiDownload, FiMaximize2 } from "react-icons/fi";
import CommonHeader from "../CommonHeader/CommonHeader";
import Lightbox from "../../Common/Luxe/Lightbox";
import { MaskHeading, ParallaxMedia, Reveal, RevealGroup, RevealItem } from "../../Common/Luxe/Luxe";
import { projectsData } from "./projectsData";
import ProjectCard from "./ProjectCard";

const statusLabel = { ongoing: "Ongoing", completed: "Completed" };

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projectsData.find((p) => p.slug === slug);
  const [shown, setShown] = useState(null);
  const close = useCallback(() => setShown(null), []);

  if (!project) {
    return (
      <section className="lx-section notfound">
        <div className="lx-container lx-heading lx-heading-center">
          <span className="lx-num notfound-num">404</span>
          <h1 className="lx-h lx-h-md">This residence could not be found</h1>
          <p className="lx-lead">It may have moved, or the link may be incomplete.</p>
          <Link to="/projects" className="swam-btn-primary px-7 py-3.5 rounded-full text-xs">
            <FiArrowLeft className="w-4 h-4" />
            <span>Back to projects</span>
          </Link>
        </div>
      </section>
    );
  }

  const gallery = project.gallery ?? [];
  const others = projectsData.filter((p) => p.slug !== project.slug && p.status === "ongoing").slice(0, 3);
  const facts = [
    { label: "Category", value: project.category },
    { label: "Location", value: project.location },
    project.status && { label: "Status", value: statusLabel[project.status] ?? project.status },
  ].filter(Boolean);

  return (
    <>
      <CommonHeader
        title={project.title}
        intro={project.description}
        backgroundImage={project.image}
        pageName={project.category}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
      />

      {/* The development */}
      <section className="lx-section lx-glow" style={{ "--glow-x": "88%", "--glow-y": "20%" }}>
        <div className="lx-container detail-intro">
          <div className="detail-story">
            <Reveal className="swam-eyebrow" y={12}>
              <span className="swam-eyebrow-rule" />
              The development
            </Reveal>
            <Reveal as="p" className="statement-text detail-statement" delay={0.1}>
              {project.overview}
            </Reveal>
          </div>

          <Reveal as="aside" className="detail-sheet lx-glass" delay={0.2}>
            <dl className="detail-facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="lx-label">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="detail-actions">
              {project.brochure && (
                <a href={project.brochure} target="_blank" rel="noopener noreferrer" className="swam-btn-primary w-full py-3.5 px-6 rounded-full text-xs">
                  <FiDownload className="w-4 h-4" />
                  <span>Download brochure</span>
                </a>
              )}
              <Link to="/contact" className="swam-btn-secondary w-full py-3.5 px-6 rounded-full text-xs">
                <span>Enquire about residences</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        {project.highlights?.length > 0 && (
          <div className="lx-container">
            <RevealGroup as="ul" className="detail-highlights" stagger={0.1}>
              {project.highlights.map((h, i) => (
                <RevealItem as="li" key={h}>
                  <span className="lx-num">{String(i + 1).padStart(2, "0")}</span>
                  <span>{h}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        )}
      </section>

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="lx-section lx-section-deep">
          <div className="lx-container">
            <div className="detail-gallery-head">
              <div className="lx-heading">
                <Reveal className="swam-eyebrow" y={12}>
                  <span className="swam-eyebrow-rule" />
                  Architecture &amp; gallery
                </Reveal>
                <MaskHeading lines={["Inside"]} accent={project.title} className="lx-h-md" delay={0.08} />
              </div>
              <Reveal className="lx-label" delay={0.2}>
                {gallery.length} images · tap to enlarge
              </Reveal>
            </div>

            <div className="mosaic">
              {gallery.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  className={`mosaic-item mosaic-${i % 5}${i === gallery.length - 1 && (i % 5 === 1 || i % 5 === 3) ? " mosaic-fill" : ""}`}
                  onClick={() => setShown(i)}
                  aria-label={`Open image ${i + 1} of ${project.title}`}
                >
                  <ParallaxMedia src={img} alt="" className="mosaic-media" strength={5} radius={18} />
                  <span className="mosaic-zoom" aria-hidden="true">
                    <FiMaximize2 />
                  </span>
                </button>
              ))}
            </div>
          </div>
          <Lightbox images={gallery} index={shown} onIndex={setShown} onClose={close} title={project.title} />
        </section>
      )}

      {/* Continue exploring */}
      {others.length > 0 && (
        <section className="lx-section">
          <div className="lx-container">
            <div className="detail-gallery-head">
              <div className="lx-heading">
                <Reveal className="swam-eyebrow" y={12}>
                  <span className="swam-eyebrow-rule" />
                  Continue exploring
                </Reveal>
                <MaskHeading lines={["More from"]} accent="the collection" className="lx-h-md" delay={0.08} />
              </div>
              <Reveal delay={0.2}>
                <Link to="/projects" className="lx-link">
                  All projects
                  <span className="lx-link-icon" aria-hidden="true">
                    <FiArrowRight />
                  </span>
                </Link>
              </Reveal>
            </div>
            <div className="listing-grid">
              {others.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

    </>
  );
};

export default ProjectDetail;
