import { Fragment, useRef } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRouteReady } from "../../../hooks/routeReady";
import { MaskHeading } from "../../Common/Luxe/Luxe";
import { EASE } from "../../Common/Luxe/ease";

/* Split a title so its closing words set in the italic accent line */
const splitTitle = (title, accent) => {
  if (accent) return { lines: [title], accent };
  const words = title.trim().split(/\s+/);
  if (words.length < 4) return { lines: [title], accent: undefined };
  const tail = words.length > 5 ? 3 : 2;
  return { lines: [words.slice(0, -tail).join(" ")], accent: words.slice(-tail).join(" ") };
};

/** Inner-page opening: full-bleed image that settles and drifts, a masked title and a quiet breadcrumb */
const CommonHeader = ({
  title = "Where Luxury Meets Practicality In Design",
  accent,
  intro,
  backgroundImage = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80",
  pageName = "PROJECTS",
  breadcrumb = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ],
}) => {
  const ref = useRef(null);
  const ready = useRouteReady();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const { lines, accent: accentLine } = splitTitle(title, accent);
  const show = (d) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease: EASE, delay: d },
  });

  return (
    <section ref={ref} className="lx-pagehead">
      <Motion.div className="lx-pagehead-media" style={reduced ? undefined : { y: imgY }}>
        <Motion.img
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          initial={reduced ? false : { scale: 1.14 }}
          animate={ready ? { scale: 1 } : undefined}
          transition={{ duration: 2.6, ease: EASE }}
        />
      </Motion.div>
      <div className="lx-pagehead-grade" aria-hidden="true" />

      <Motion.div className="lx-container lx-pagehead-inner" style={reduced ? undefined : { opacity: fade }}>
        <Motion.div className="swam-eyebrow" {...show(0.15)}>
          <span className="swam-eyebrow-rule" />
          {pageName}
        </Motion.div>
        <MaskHeading as="h1" lines={lines} accent={accentLine} className="lx-h-xl lx-pagehead-title" delay={0.25} play={ready} />

        <div className="lx-pagehead-foot">
          {intro ? (
            <Motion.p className="lx-pagehead-intro" {...show(0.6)}>
              {intro}
            </Motion.p>
          ) : (
            <span />
          )}
          <Motion.nav aria-label="Breadcrumb" className="lx-crumbs" {...show(0.7)}>
            {breadcrumb.map((item, i) => {
              const last = i === breadcrumb.length - 1;
              return (
                <Fragment key={item.path}>
                  {last ? (
                    <span aria-current="page">{item.name}</span>
                  ) : (
                    <>
                      <Link to={item.path}>{item.name}</Link>
                      <span className="lx-crumbs-dot" aria-hidden="true" />
                    </>
                  )}
                </Fragment>
              );
            })}
          </Motion.nav>
        </div>
      </Motion.div>
    </section>
  );
};

export default CommonHeader;
