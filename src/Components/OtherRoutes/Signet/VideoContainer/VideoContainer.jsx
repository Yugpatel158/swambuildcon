import { useEffect, useRef, useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { FiPause, FiPlay } from "react-icons/fi";
import { MaskHeading, Reveal } from "../../../Common/Luxe/Luxe";
import { EASE } from "../../../Common/Luxe/ease";

/** Aerial film: opens on view, plays only while visible, with one quiet control */
const VideoContainer = () => {
  const videoRef = useRef(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current && !reduce) video.play().catch(() => {});
        else if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <section className="lx-section lx-section-deep" aria-label="Signet aerial film">
      <div className="lx-container">
        <div className="lx-heading lx-heading-center film-head">
          <Reveal className="swam-eyebrow" y={12}>
            <span className="swam-eyebrow-rule" />
            Aerial perspective
            <span className="swam-eyebrow-rule" />
          </Reveal>
          <MaskHeading as="h2" className="lx-h lx-h-md" lines={["Seen from"]} accent="above" />
        </div>

        <Motion.div
          className="film-frame"
          initial={reduce ? false : { clipPath: "inset(7% 7% 7% 7% round 28px)", opacity: 0.4 }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 24px)", opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          <video
            ref={videoRef}
            className="film-video"
            poster="/Images/projectsImages/Image1.jpg"
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onClick={toggle}
          >
            <source src="/Images/DroneVideo/SIGNETDroneVideo.mp4" type="video/mp4" />
          </video>
          <div className="film-shade" aria-hidden="true" />
          <div className="film-bar">
            <button
              type="button"
              className="film-toggle"
              onClick={toggle}
              aria-label={playing ? "Pause film" : "Play film"}
            >
              {playing ? <FiPause className="w-4 h-4" /> : <FiPlay className="w-4 h-4 translate-x-px" />}
            </button>
            <span className="film-caption">
              <span className="lx-label">Signet</span>
              <span className="film-title">Drone walkthrough</span>
            </span>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default VideoContainer;
