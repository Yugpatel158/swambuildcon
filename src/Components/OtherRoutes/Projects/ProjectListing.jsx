import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion as Motion } from "framer-motion";
import CommonHeader from "../CommonHeader/CommonHeader";
import { Reveal } from "../../Common/Luxe/Luxe";
import { projectsData } from "./projectsData";
import ProjectCard from "./ProjectCard";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "ongoing", label: "Ongoing" },
  { id: "completed", label: "Completed" },
];

/** Shared portfolio page: header, an optional gliding filter, and the project grid */
export default function ProjectListing({ header, initialFilter = "all", showFilter = false }) {
  const [filter, setFilter] = useState(initialFilter);
  const projects = filter === "all" ? projectsData : projectsData.filter((p) => p.status === filter);
  const count = (id) => (id === "all" ? projectsData.length : projectsData.filter((p) => p.status === id).length);

  return (
    <>
      <CommonHeader {...header} />

      <section className="lx-section lx-section-tight">
        <div className="lx-container">
          {showFilter && (
            <Reveal className="listing-bar">
              <LayoutGroup id="project-filter">
                <div className="segmented" role="tablist" aria-label="Filter projects">
                  {FILTERS.map((f) => {
                    const active = f.id === filter;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`segmented-option ${active ? "is-active" : ""}`}
                        onClick={() => setFilter(f.id)}
                      >
                        {active && (
                          <Motion.span
                            layoutId="segmented-thumb"
                            className="segmented-thumb"
                            transition={{ type: "spring", stiffness: 260, damping: 32 }}
                          />
                        )}
                        <span className="segmented-label">{f.label}</span>
                        <span className="segmented-count">{String(count(f.id)).padStart(2, "0")}</span>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>
              <span className="lx-label">Ahmedabad · Since 2003</span>
            </Reveal>
          )}

          <Motion.div layout className="listing-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {projects.map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index} />
              ))}
            </AnimatePresence>
          </Motion.div>
        </div>
      </section>

    </>
  );
}
