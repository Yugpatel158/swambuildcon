import React, { useEffect, useState } from "react";
import VideoContainer from "./VideoContainer/VideoContainer";
import FloorPlans from "./FloorPlans/FloorPlans";
import { FaDownload, FaSpinner } from "react-icons/fa";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";
import AnimatedCounter from "../../Common/AnimatedCounter/AnimatedCounter";

const Signet = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      const link = document.createElement("a");
      link.href = "/Images/Broucher/Signet Final Brochure.pdf";
      link.download = "Signet_Final_Brochure.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsDownloading(false);
    }, 1500);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-navy-950 min-h-screen text-white pt-20 sm:pt-24 overflow-x-clip">
      {/* Hero Banner */}
      <div className="relative min-h-[42vh] sm:min-h-[55vh] flex items-end pt-16 pb-10 sm:pb-16 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/Images/projectsImages/Image1.jpg')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-navy-950/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div data-aos="fade-up">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3">
              <span className="w-6 h-[2px] bg-gold-400" />
              SIGNATURE RESIDENCE
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
              Signet <br />
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400">
                New Ranip, Ahmedabad
              </span>
            </h1>
          </div>
        </div>
      </div>

      {/* Overview & Amenities Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 sm:mb-16">
          <div className="lg:col-span-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white mb-4">
              Innovatively Designed Residences with Expansive Balconies
            </h2>
            <p className="text-slate-300 font-light text-base sm:text-lg leading-relaxed max-w-3xl">
              An elevated sanctuary where sculptural interiors, panoramic urban views, and
              thoughtfully planned spaces seamlessly blend comfort, style, and everyday ease.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="p-5 sm:p-6 rounded-2xl bg-navy-900/90 border border-gold-500/30 flex items-center gap-4 shadow-xl w-full sm:w-auto">
              <span className="text-4xl sm:text-5xl font-mono font-bold text-gold-400">
                <AnimatedCounter target="20" />
              </span>
              <span className="text-xs uppercase tracking-widest text-slate-300 font-semibold leading-snug">
                Curated <br />
                <span className="text-white">Lifestyle Amenities</span>
              </span>
            </div>
          </div>
        </div>

        {/* Gallery & Brochure Action */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-5 sm:p-8 rounded-2xl bg-navy-900/80 border border-navy-800 shadow-xl space-y-5">
              <p className="text-slate-300 font-light text-base leading-relaxed">
                Experience the calm and elegance of spacious 3 &amp; 4 BHK layouts. Download our
                complete project specification brochure including unit plans, structure details,
                and amenity maps.
              </p>

              <button
                type="button"
                onClick={handleDownload}
                disabled={isDownloading}
                className="swam-btn-primary w-full py-4 px-6 text-xs sm:text-[13px] rounded-full"
              >
                {isDownloading ? (
                  <>
                    <FaSpinner className="animate-spin text-navy-950" />
                    <span>Preparing Brochure...</span>
                  </>
                ) : (
                  <>
                    <FaDownload className="text-navy-950" />
                    <span>Download Signet Brochure</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden border border-navy-800 shadow-xl bg-navy-900">
              <ImageReveal
                src="/Images/SignteImages/1.jpeg"
                alt="Signet Interior Detail"
                className="w-full h-56 sm:h-72 object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-navy-800 shadow-2xl bg-navy-900">
              <ImageReveal
                src="/Images/SignteImages/2.jpeg"
                alt="Signet Luxury Living Room"
                className="w-full h-[280px] sm:h-[420px] lg:h-[520px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Drone Video */}
      <VideoContainer />

      {/* Floor Plans */}
      <FloorPlans />
    </div>
  );
};

export default Signet;
