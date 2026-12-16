import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiCalendar, FiArrowUpRight, FiClock } from "react-icons/fi";
import { newsData } from "./newsData";

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const NewsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeCategory, setActiveCategory] = useState("All");

  const featuredPost = useMemo(
    () => newsData.find((post) => post.featured) || newsData[0],
    []
  );

  const categories = useMemo(() => {
    const unique = new Set(newsData.map((post) => post.category));
    return ["All", ...unique];
  }, []);

  const restPosts = useMemo(() => {
    const posts = newsData.filter((post) => post.slug !== featuredPost.slug);
    if (activeCategory === "All") return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [activeCategory, featuredPost]);

  return (
    <div className="bg-navy-950 min-h-screen pt-20 sm:pt-28 pb-16 sm:pb-24 text-white">
      {/* Hero Header */}
      <section className="relative py-12 sm:py-20 lg:py-24 bg-gradient-to-b from-navy-900 to-navy-950 border-b border-navy-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            data-aos="fade-up"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3"
          >
            <span className="w-6 h-[2px] bg-gold-400" />
            INSIGHTS &amp; PRESS
            <span className="w-6 h-[2px] bg-gold-400" />
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="150"
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight mb-4"
          >
            What’s Happening At{" "}
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400">
              SWAM Buildcon
            </span>
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="250"
            className="text-slate-300 font-light text-base sm:text-lg max-w-2xl mx-auto"
          >
            Project launches, construction milestones, industry insights, and architectural news
            straight from the SWAM engineering and design team.
          </p>
        </div>
      </section>

      {/* Featured Post Card */}
      {featuredPost && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
          <div
            data-aos="fade-up"
            className="group relative rounded-3xl bg-gradient-to-b from-navy-900/95 via-navy-900 to-navy-950 border border-gold-400/25 hover:border-gold-300/45 overflow-hidden shadow-[0_24px_60px_-20px_rgba(4,9,15,0.9)] grid grid-cols-1 lg:grid-cols-12 transition-all duration-500"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-gold-300/45 to-transparent"
            />
            <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-auto lg:min-h-[380px] overflow-hidden bg-navy-950">
              <img
                src={featuredPost.image || featuredPost.coverImage}
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-5 left-5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] bg-navy-950/80 backdrop-blur-md text-gold-200 border border-gold-300/35 shadow-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-300" />
                  Featured Story
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs text-gold-400 font-medium mb-3">
                  <span className="flex items-center gap-1.5">
                    <FiCalendar className="w-3.5 h-3.5" />
                    {formatDate(featuredPost.date)}
                  </span>
                  <span>•</span>
                  <span>{featuredPost.category}</span>
                </div>

                <h2
                  className="text-2xl sm:text-3xl font-medium text-white group-hover:text-gold-200 transition-colors mb-4 leading-snug"
                  style={{ fontFamily: "var(--swam-serif)" }}
                >
                  {featuredPost.title}
                </h2>

                <p className="text-slate-300 font-light text-sm sm:text-base leading-relaxed line-clamp-4">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <FiClock className="w-3.5 h-3.5" />
                  {featuredPost.readTime || "4 min read"}
                </span>

                <span className="swam-btn-outline rounded-full !pl-4 !pr-1.5 !py-1.5 text-[11px]">
                  <span>Read Article</span>
                  <span className="w-7 h-7 shrink-0 rounded-full bg-gold-400/15 border border-gold-300/30 flex items-center justify-center">
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Filter Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 whitespace-nowrap px-5 py-2.5 text-xs ${
                activeCategory === cat ? "swam-pill-active" : "swam-pill"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-10">
          {restPosts.map((post, index) => (
            <article
              key={post.slug}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 120}
              className="group relative rounded-2xl bg-gradient-to-b from-navy-900/95 via-navy-900 to-navy-950 border border-gold-400/20 hover:border-gold-300/45 overflow-hidden shadow-[0_18px_46px_-18px_rgba(4,9,15,0.85)] hover:shadow-[0_28px_64px_-16px_rgba(4,9,15,0.95),0_0_32px_-12px_rgba(168,191,214,0.2)] transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500"
              />
              <div>
                <div className="relative h-56 overflow-hidden bg-navy-950">
                  <img
                    src={post.image || post.coverImage}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-3.5 right-3.5">
                    <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.14em] font-semibold bg-navy-950/80 backdrop-blur-md text-gold-200 border border-gold-300/30">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-1.5 text-xs text-gold-400 mb-2.5">
                    <FiCalendar className="w-3.5 h-3.5" />
                    <span>{formatDate(post.date)}</span>
                  </div>

                  <h3
                    className="text-xl sm:text-2xl font-medium text-white group-hover:text-gold-200 transition-colors mb-3 leading-snug"
                    style={{ fontFamily: "var(--swam-serif)" }}
                  >
                    {post.title}
                  </h3>

                  <p className="text-slate-300/90 font-light text-sm line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-7 py-4 border-t border-white/10 bg-navy-950/50 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-400">
                  {post.readTime || "3 min read"}
                </span>

                <span className="inline-flex items-center gap-2 pl-3.5 pr-1.5 py-1 rounded-full border border-gold-400/25 bg-navy-900/70 text-[11px] font-semibold uppercase tracking-wider text-gold-200 group-hover:bg-white group-hover:text-navy-950 group-hover:border-white transition-all duration-300">
                  <span>Explore</span>
                  <span className="w-6 h-6 shrink-0 rounded-full bg-gold-400/15 group-hover:bg-navy-950/10 flex items-center justify-center">
                    <FiArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default NewsPage;
