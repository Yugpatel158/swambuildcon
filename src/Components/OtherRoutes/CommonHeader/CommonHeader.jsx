import React from "react";
import { Link } from "react-router-dom";

const CommonHeader = ({
  title = "Where Luxury Meets Practicality In Design",
  backgroundImage = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80",
  pageName = "PROJECTS",
  breadcrumb = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ],
}) => {
  return (
    <section className="relative min-h-[38vh] sm:min-h-[45vh] lg:min-h-[50vh] flex items-end pt-28 sm:pt-36 pb-12 sm:pb-16 lg:pb-20 bg-navy-950 overflow-hidden">
      {/* Background Image with Multilayer Navy Gradient */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          {/* Left Title */}
          <div className="max-w-3xl" data-aos="fade-up">
            <div className="swam-eyebrow mb-5">
              <span className="swam-eyebrow-rule" />
              {pageName}
            </div>
            <h1 className="swam-display text-white">
              {title}
            </h1>
          </div>

          {/* Right Breadcrumbs */}
          <div data-aos="fade-up" data-aos-delay="150" className="md:text-right">
            <nav aria-label="Breadcrumb" className="inline-flex flex-wrap items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full bg-navy-950/55 backdrop-blur-md border border-white/10 text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] max-w-full">
              {breadcrumb.map((item, index) => {
                const isLast = index === breadcrumb.length - 1;
                return (
                  <span key={index} className="inline-flex items-center gap-2">
                    {isLast ? (
                      <span className="text-gold-300" aria-current="page">{item.name}</span>
                    ) : (
                      <>
                        <Link
                          to={item.path}
                          className="text-slate-300 hover:text-gold-200 transition-colors"
                        >
                          {item.name}
                        </Link>
                        <span className="w-3 h-px bg-gold-400/50" aria-hidden="true" />
                      </>
                    )}
                  </span>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommonHeader;
