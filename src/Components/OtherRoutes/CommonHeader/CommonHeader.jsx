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
          <div className="max-w-2xl" data-aos="fade-up">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3">
              <span className="w-6 h-[2px] bg-gold-400" />
              {pageName}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight">
              {title}
            </h1>
          </div>

          {/* Right Breadcrumbs */}
          <div data-aos="fade-up" data-aos-delay="150" className="md:text-right">
            <nav className="inline-flex flex-wrap items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-navy-900/80 backdrop-blur-md border border-navy-800 text-xs sm:text-sm max-w-full">
              {breadcrumb.map((item, index) => {
                const isLast = index === breadcrumb.length - 1;
                return (
                  <span key={index} className="inline-flex items-center gap-2">
                    {isLast ? (
                      <span className="text-gold-400 font-medium">{item.name}</span>
                    ) : (
                      <>
                        <Link
                          to={item.path}
                          className="text-slate-300 hover:text-gold-200 transition-colors"
                        >
                          {item.name}
                        </Link>
                        <span className="text-gold-500/60">/</span>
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
