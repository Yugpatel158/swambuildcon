import React from "react";
import OurHistoryData from "./OurHisoryInfo";
import ImageReveal from "../../Common/ImageReveal/ImageReveal";

const AnimatedNumber = ({ target, isVisible, duration = 2000 }) => {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!isVisible) {
      setCount(0);
      return;
    }

    let start = 0;
    const end = parseInt(target, 10);
    if (isNaN(end)) return;

    const totalFrames = duration / 16;
    const increment = end / totalFrames;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, target, duration]);

  return <span>{count}</span>;
};

const AnimatedSummary = ({ text, duration = 2000 }) => {
  const countRef = React.useRef(null);
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, []);

  const renderAnimatedText = (inputText) => {
    const parts = inputText.split(/(\d+)/);
    return parts.map((part, index) => {
      if (/^\d+$/.test(part)) {
        return (
          <AnimatedNumber
            key={index}
            target={part}
            isVisible={isVisible}
            duration={duration}
          />
        );
      }
      return part;
    });
  };

  return <div ref={countRef}>{renderAnimatedText(text)}</div>;
};

const OurHistory = () => {
  return (
    <section className="py-20 lg:py-28 bg-navy-950 border-t border-navy-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column Sticky Image */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div
                data-aos="fade-up"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3"
              >
                <span className="w-6 h-[2px] bg-gold-400" />
                OUR PROVEN JOURNEY
              </div>
              <h2
                data-aos="fade-up"
                data-aos-delay="150"
                className="text-3xl sm:text-4xl font-light text-white leading-tight mb-6"
              >
                Over Two Decades Of <br />
                <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400">
                  Landmark Developments
                </span>
              </h2>
              <p className="text-slate-300 font-light text-sm sm:text-base leading-relaxed mb-8">
                From luxury bungalows to high-rise communities across Ahmedabad, our trajectory
                reflects sustained trust, engineering discipline, and architectural prestige.
              </p>

              <div className="rounded-2xl overflow-hidden border border-navy-800 shadow-2xl bg-navy-900 group">
                <ImageReveal
                  src="https://framerusercontent.com/images/xojEn6Njo19YGpAHVo8MU5Y0E.jpg"
                  alt="SWAM Architectural Legacy"
                  className="w-full h-[260px] sm:h-[360px] lg:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Right Column Timeline List */}
          <div className="lg:col-span-7 space-y-4">
            {OurHistoryData.map((item, index) => (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={(index % 4) * 100}
                className="group relative p-5 sm:p-6 rounded-2xl bg-navy-900/80 border border-navy-800 hover:border-gold-500/40 shadow-xl transition-all duration-300 hover:-translate-y-0.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                  {/* Gold Year Badge */}
                  <span className="px-3 sm:px-3.5 py-1.5 rounded-lg bg-navy-950 border border-gold-500/40 text-gold-400 font-mono text-xs sm:text-sm font-bold tracking-wider shrink-0">
                    {item.date}
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-base sm:text-xl font-semibold text-white group-hover:text-gold-300 transition-colors break-words">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-0.5 break-words">
                      {item.location}
                    </p>
                  </div>
                </div>

                {/* Units Counter */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0 border-navy-800 shrink-0">
                  <div className="text-xl sm:text-2xl font-extrabold text-gold-400 font-mono">
                    <AnimatedSummary text={item.unitSummary || "50+"} />
                  </div>
                  <span className="text-[10px] sm:text-[11px] tracking-widest uppercase text-slate-400 font-medium">
                    UNITS BUILT
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurHistory;
