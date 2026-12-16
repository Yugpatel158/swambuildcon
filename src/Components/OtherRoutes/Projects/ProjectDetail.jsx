import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { projectsData } from "./projectsData";
import { FiArrowLeft, FiDownload, FiPhoneCall, FiCheck, FiMapPin } from "react-icons/fi";

const ProjectDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const project = projectsData.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 bg-navy-950 text-white px-4 text-center pt-28">
        <h2 className="text-3xl font-bold">Project Not Found</h2>
        <p className="text-slate-400">The project you are looking for does not exist or has been relocated.</p>
        <Link
          to="/projects"
          className="swam-btn-primary px-6 py-3 rounded-full text-xs"
        >
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-navy-950 min-h-screen pt-20 sm:pt-24 pb-16 sm:pb-24 text-white overflow-x-clip">
      {/* Project Hero */}
      <section className="relative min-h-[42vh] sm:min-h-[50vh] lg:min-h-[60vh] flex items-end pt-20 pb-12 sm:pb-16 overflow-hidden">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ backgroundImage: `url(${project.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div data-aos="fade-up" className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3">
              <span className="w-6 h-[2px] bg-gold-400" />
              {project.category}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight mb-4">
              {project.title}
            </h1>

            <div className="flex items-center gap-2 text-sm text-gold-300 mb-4">
              <FiMapPin className="w-4 h-4 text-gold-400" />
              <span>{project.location}</span>
            </div>

            <p className="text-base sm:text-lg text-slate-300 font-light max-w-2xl leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6" data-aos="fade-right">
            {/* Project Specs Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-navy-900/90 border border-navy-800 shadow-xl">
              <h3 className="text-sm uppercase tracking-widest font-semibold text-gold-400 mb-5 pb-3 border-b border-navy-800">
                Project Overview
              </h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-400 shrink-0">Category</span>
                  <span className="text-white font-medium text-right">{project.category}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-400 shrink-0">Location</span>
                  <span className="text-white font-medium text-right">{project.location}</span>
                </div>
                {project.status && (
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-slate-400 shrink-0">Status</span>
                    <span className="text-gold-300 font-semibold uppercase text-xs text-right">
                      {project.status}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Highlights Card */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="p-6 sm:p-7 rounded-2xl bg-navy-900/90 border border-navy-800 shadow-xl">
                <h3 className="text-sm uppercase tracking-widest font-semibold text-gold-400 mb-5 pb-3 border-b border-navy-800">
                  Key Highlights
                </h3>
                <ul className="space-y-3 text-sm text-slate-200">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <FiCheck className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Actions Card */}
            <div className="space-y-3">
              {project.brochure && (
                <a
                  href={project.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="swam-btn-primary w-full py-3.5 px-6 rounded-full text-xs"
                >
                  <FiDownload className="w-4 h-4 text-navy-950" />
                  <span>Download Brochure PDF</span>
                </a>
              )}

              <Link
                to="/contact"
                className="swam-btn-secondary w-full py-3.5 px-6 rounded-full text-xs"
              >
                <FiPhoneCall className="w-4 h-4 text-gold-400" />
                <span>Enquire About Units</span>
              </Link>
            </div>
          </aside>

          {/* Main Column */}
          <main className="lg:col-span-8 space-y-12" data-aos="fade-up">
            {/* Overview */}
            <div className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-navy-900/70 border border-navy-800 shadow-xl">
              <h2 className="text-2xl sm:text-3xl font-light text-white mb-5">
                About The Development
              </h2>
              <p className="text-slate-300 font-light text-base sm:text-lg leading-relaxed">
                {project.overview}
              </p>
            </div>

            {/* Gallery Grid */}
            {project.gallery && project.gallery.length > 0 && (
              <div>
                <h2 className="text-2xl sm:text-3xl font-light text-white mb-6">
                  Architecture &amp; Gallery
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {project.gallery.map((img, i) => (
                    <div
                      key={i}
                      className="group relative h-56 sm:h-64 rounded-xl overflow-hidden bg-navy-900 border border-navy-800"
                    >
                      <img
                        src={img}
                        alt={`${project.title} render ${i + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>

        {/* Back Link */}
        <div className="mt-16 pt-8 border-t border-navy-850">
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="swam-btn-secondary px-5 py-2.5 rounded-full text-xs"
          >
            <FiArrowLeft className="w-4 h-4 text-gold-400" />
            <span>Back to All Projects</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
