import React, { useRef, useState, useEffect } from "react";

const ImageReveal = ({ src, alt, className = "", width, height }) => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.08,
        rootMargin: "80px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden bg-navy-900 ${className}`}
      style={{ width, height }}
    >
      {/* Smooth GPU curtain reveal overlay */}
      <div
        className={`absolute inset-0 z-10 bg-gradient-to-b from-navy-850 to-navy-900 origin-top pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible ? "scale-y-0" : "scale-y-100"
        }`}
        style={{ willChange: "transform" }}
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default ImageReveal;
