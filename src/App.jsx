import { useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll, useSpring } from "framer-motion";
import "./App.css";
import NavigationBar from "./Components/NavigationBar/NavigationBar";
import HeroRoutes from "./Components/HeroRoutes/HeroRoutes";
import AboutUs from "./Components/OtherRoutes/AboutUs/AboutUs";
import { Routes, Route, useLocation } from "react-router-dom";
import ContactCommon from "./Components/ContactCommon/ContactCommon";
import AOS from "aos";
import "aos/dist/aos.css";
import "lenis/dist/lenis.css";
import Footer from "./Components/OtherRoutes/Footer/Footer";
import ContactUs from "./Components/OtherRoutes/ContactUs/ContactUs";
import ProjectsPage from "./Components/OtherRoutes/Projects/ProjectsPage";
import ProjectDetail from "./Components/OtherRoutes/Projects/ProjectDetail";
import OngoingProjectsPage from "./Components/OtherRoutes/Projects/OngoingProjectsPage";
import CompletedProjectsPage from "./Components/OtherRoutes/Projects/CompletedProjectsPage";
import ChannelPartnerPage from "./Components/OtherRoutes/ChannelPartner/ChannelPartnerPage";
import ViewsMediaPage from "./Components/OtherRoutes/ViewAndMedia/ViewsMediaPage";
import NewsPage from "./Components/OtherRoutes/News/News";
import Signet from "./Components/OtherRoutes/Signet/Signet";
import Loader from "./Components/Loader/Loader";
import { projectsData } from "./Components/OtherRoutes/Projects/projectsData";
import { useLightSurface } from "./hooks/useLightSurface";
import { RouteReadyContext } from "./hooks/routeReady";
import { claimPrologue } from "./hooks/prologue";
import { scrollToTopInstant, setScrollLocked, useSmoothScroll } from "./hooks/smoothScroll";

const ROUTE_PAGE_NAMES = {
  "/": "Home",
  "/about": "About Us",
  "/contact": "Contact Us",
  "/ongoing": "Ongoing Projects",
  "/completed": "Completed Projects",
  "/partner": "Channel Partner",
  "/gallery": "Views & Media",
  "/news": "News & Updates",
  "/projects": "All Projects",
  "/signet": "Signet",
};

function getPageName(pathname) {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (ROUTE_PAGE_NAMES[normalized]) {
    return ROUTE_PAGE_NAMES[normalized];
  }
  if (normalized.startsWith("/projects/")) {
    const slug = normalized.slice("/projects/".length);
    const project = projectsData.find((p) => p.slug === slug);
    if (project?.title) return project.title;
    return "Project Details";
  }
  return "SWAM Buildcon";
}

let hasShownInitialSplash = false;

function RouteExperience({ children, pageName }) {
  const reduced = useReducedMotion();
  /* A visit that starts on the home page opens with the hero's own SWAM-mark prologue instead */
  const [prologue] = useState(() => !reduced && claimPrologue(window.location.pathname));
  const [loading, setLoading] = useState(!reduced && !prologue);
  const [splashDuration] = useState(() => (hasShownInitialSplash ? 1100 : 1800));
  const showLoader = loading && !reduced;

  useLayoutEffect(() => {
    scrollToTopInstant();
  }, []);
  /* No scrolling underneath the splash; glide resumes as the page is revealed */
  useEffect(() => {
    if (prologue) return undefined; /* the prologue holds its own lock */
    setScrollLocked(showLoader);
    return () => setScrollLocked(false);
  }, [showLoader, prologue]);
  useEffect(() => {
    if (reduced) {
      hasShownInitialSplash = true;
      return;
    }
    const timer = window.setTimeout(() => {
      hasShownInitialSplash = true;
      setLoading(false);
    }, splashDuration);
    return () => window.clearTimeout(timer);
  }, [reduced, splashDuration]);
  useEffect(() => {
    if (!showLoader) {
      const id = window.requestAnimationFrame(() => AOS.refresh());
      return () => window.cancelAnimationFrame(id);
    }
  }, [showLoader]);
  return (
    <>
      <AnimatePresence>
        {showLoader && (
          <Loader key="swam-splash" duration={splashDuration} pageName={pageName} />
        )}
      </AnimatePresence>
      <motion.div
        className="route-content"
        initial={false}
        animate={{ opacity: showLoader ? 0 : 1 }}
        transition={{ duration: reduced ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
        inert={showLoader || undefined}
        aria-hidden={showLoader || undefined}
      >
        <RouteReadyContext.Provider value={!showLoader}>{children}</RouteReadyContext.Provider>
      </motion.div>
    </>
  );
}

function ScrollProgressLine() {
  const reduced = useReducedMotion();
  const onLightSurface = useLightSurface(36);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[1.5px] z-[60] pointer-events-none"
      style={{ transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      <motion.div
        className={`h-full origin-left bg-gradient-to-r transition-colors duration-200 ${
          onLightSurface
            ? "from-gold-600 via-navy-800 to-navy-950 shadow-[0_0_6px_rgba(16,28,41,0.28)]"
            : "from-gold-600 via-gold-500 to-[#b4c9df] shadow-[0_0_6px_rgba(180,201,223,0.5)]"
        }`}
        style={{
          scaleX: reduced ? scrollYProgress : scaleX,
          willChange: "transform",
        }}
      />
    </div>
  );
}

function App() {
  useSmoothScroll();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 60,
      once: true,
      easing: "ease-out-cubic",
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  const location = useLocation();
  const pageName = getPageName(location.pathname);

  return (
    <MotionConfig reducedMotion="user">
      <div className="swam-site min-h-screen bg-navy-950 text-white flex flex-col selection:bg-gold-400 selection:text-navy-950 font-outfit">
        <ScrollProgressLine />
        <a className="skip-link" href="#page-content">Skip to content</a>
        <NavigationBar />
        <RouteExperience key={location.pathname} pageName={pageName}>
          <main id="page-content" className="flex-grow" tabIndex={-1}>
            <Routes>
              <Route path="/" element={<HeroRoutes />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/ongoing" element={<OngoingProjectsPage />} />
              <Route path="/completed" element={<CompletedProjectsPage />} />
              <Route path="/partner" element={<ChannelPartnerPage />} />
              <Route path="/gallery" element={<ViewsMediaPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/signet" element={<Signet />} />
            </Routes>
          </main>
          {location.pathname !== "/contact" && <ContactCommon />}
          <Footer />
        </RouteExperience>
      </div>
    </MotionConfig>
  );
}

export default App;
