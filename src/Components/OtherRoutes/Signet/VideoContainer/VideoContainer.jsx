import React, { useRef, useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";

const VideoContainer = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="py-20 bg-navy-900/60 border-t border-navy-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3">
            <span className="w-6 h-[2px] bg-gold-400" />
            AERIAL PERSPECTIVE
            <span className="w-6 h-[2px] bg-gold-400" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight">
            Signet Drone Walkthrough
          </h2>
        </div>

        <div className="max-w-5xl mx-auto relative rounded-3xl overflow-hidden border border-navy-800 shadow-2xl bg-navy-950 group">
          <video
            ref={videoRef}
            className="w-full aspect-video object-cover cursor-pointer"
            autoPlay
            controls
            muted
            loop
            playsInline
            onClick={togglePlay}
          >
            <source src="/Images/DroneVideo/SIGNETDroneVideo.mp4" type="video/mp4" />
          </video>

          {/* Floating play/pause pill toggle */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause Video" : "Play Video"}
            className="swam-btn-primary absolute top-3 right-3 sm:top-auto sm:bottom-6 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full z-20"
          >
            {isPlaying ? <FaPause size={15} /> : <FaPlay size={15} className="ml-0.5" />}
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoContainer;
