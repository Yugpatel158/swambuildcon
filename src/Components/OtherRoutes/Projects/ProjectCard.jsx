import { Link } from "react-router-dom";
import { FiArrowUpRight, FiDownload, FiMapPin } from "react-icons/fi";
import ProjectStatusBadge from "./ProjectStatusBadge";

/**
 * Architectural luxury project card shared across All Projects, Ongoing, and Completed views.
 */
export default function ProjectCard({ project, index = 0 }) {
  const detailPath = project.slug === "signet" ? "/signet" : `/projects/${project.slug}`;
  const hasDetails = project.details !== false;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 140}
      className="group relative rounded-2xl bg-gradient-to-b from-navy-900/95 via-navy-900 to-navy-950 border border-gold-400/20 hover:border-gold-300/50 shadow-[0_18px_46px_-18px_rgba(4,9,15,0.85)] hover:shadow-[0_28px_64px_-16px_rgba(4,9,15,0.95),0_0_32px_-12px_rgba(168,191,214,0.2)] overflow-hidden transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between"
    >
      {/* Top metallic hairline accent */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-gold-300/45 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500"
      />

      <div>
        {/* Image Wrap */}
        <div className="swam-zoom-in relative h-64 sm:h-72 overflow-hidden bg-navy-950">
          <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
            <ProjectStatusBadge status={project.status} />

            {project.completedYear && (
              <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wider bg-navy-950/80 backdrop-blur-md text-gold-200 border border-gold-400/30 shadow-md">
                {project.completedYear}
              </span>
            )}
          </div>

          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-navy-950/35 pointer-events-none" />
        </div>

        {/* Card Content */}
        <div className="p-6 sm:p-7">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-gold-300 uppercase tracking-[0.16em] mb-2.5">
            <FiMapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span className="truncate">{project.location}</span>
            {project.category && (
              <>
                <span className="text-gold-400/50">•</span>
                <span className="text-slate-300 truncate">{project.category}</span>
              </>
            )}
          </div>

          <h3
            className="text-2xl sm:text-[28px] font-medium tracking-tight text-white group-hover:text-gold-200 transition-colors mb-2.5 leading-snug"
            style={{ fontFamily: "var(--swam-serif)" }}
          >
            {project.title}
          </h3>

          {project.description && (
            <p className="text-slate-300/90 font-light text-sm line-clamp-3 leading-relaxed">
              {project.description}
            </p>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-5 sm:px-7 py-4 border-t border-white/10 bg-navy-950/50 flex flex-wrap items-center justify-between gap-3">
        {hasDetails ? (
          <Link
            to={detailPath}
            className="swam-btn-outline rounded-full !pl-4 !pr-1.5 !py-1.5 text-[11px] group/btn"
          >
            <span>Explore Project</span>
            <span className="w-7 h-7 shrink-0 rounded-full bg-gold-400/15 border border-gold-300/30 group-hover/btn:bg-navy-950 group-hover/btn:border-navy-950 group-hover/btn:text-white flex items-center justify-center transition-all duration-300">
              <FiArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </span>
          </Link>
        ) : (
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-semibold text-gold-300/90">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
            <span>Delivered Landmark</span>
          </span>
        )}

        {project.brochure && (
          <a
            href={project.brochure}
            download
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-gold-400/25 bg-navy-900/70 hover:bg-gold-300 hover:text-navy-950 hover:border-gold-300 text-[11px] uppercase tracking-wider font-semibold text-slate-200 transition-all duration-300"
          >
            <FiDownload className="w-3.5 h-3.5" />
            <span>Brochure</span>
          </a>
        )}
      </div>
    </article>
  );
}
