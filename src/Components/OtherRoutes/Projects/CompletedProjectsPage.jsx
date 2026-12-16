import { useEffect } from "react";
import { projectsData } from "./projectsData";
import ProjectCard from "./ProjectCard";

const CompletedProjectsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const completedProjects = projectsData.filter(
    (project) => project.status === "completed"
  );

  return (
    <div className="bg-navy-950 min-h-screen pt-20 sm:pt-28 pb-16 sm:pb-24">
      {/* Hero Header */}
      <section className="relative py-12 sm:py-20 lg:py-24 bg-gradient-to-b from-navy-900 to-navy-950 border-b border-navy-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            data-aos="fade-up"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3"
          >
            <span className="w-6 h-[2px] bg-gold-400" />
            DELIVERED EXCELLENCE
            <span className="w-6 h-[2px] bg-gold-400" />
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="150"
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight mb-4"
          >
            Completed{" "}
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400">
              Landmarks
            </span>
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="250"
            className="text-slate-300 font-light text-base sm:text-lg max-w-2xl mx-auto"
          >
            Delivered promises and thriving communities people now call home. A testament to SWAM’s
            strict adherence to quality, durability, and on-time execution.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-16">
        {completedProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {completedProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-navy-900/50 rounded-2xl border border-navy-800">
            <p className="text-slate-400 text-lg">No completed projects to display currently.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default CompletedProjectsPage;
