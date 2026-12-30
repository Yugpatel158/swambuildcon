import { useEffect } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { setScrollLocked } from "../../../hooks/smoothScroll";
import { EASE } from "./ease";

/** Full-screen image viewer: arrows, swipe, Escape; `index` null means closed */
export default function Lightbox({ images, index, onIndex, onClose, title = "" }) {
  const open = index !== null && index !== undefined;
  const count = images.length;
  const go = (d) => onIndex((index + d + count) % count);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((i) => (i + 1) % count);
      if (e.key === "ArrowLeft") onIndex((i) => (i - 1 + count) % count);
    };
    setScrollLocked(true);
    window.addEventListener("keydown", onKey);
    return () => {
      setScrollLocked(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, count, onClose, onIndex]);

  return (
    <AnimatePresence>
      {open && (
        <Motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          data-lenis-prevent
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
            <span className="lightbox-count">
              <em>{String(index + 1).padStart(2, "0")}</em> / {String(count).padStart(2, "0")}
            </span>
            <button type="button" className="swam-icon-btn w-12 h-12" onClick={onClose} aria-label="Close gallery" autoFocus>
              <FiX className="w-5 h-5" />
            </button>
          </div>

          <div className="lightbox-stage">
            <AnimatePresence mode="popLayout" initial={false}>
              <Motion.img
                key={images[index]}
                src={images[index]}
                alt={`${title} image ${index + 1}`}
                className="lightbox-img"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                drag={count > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
              />
            </AnimatePresence>
          </div>

          {count > 1 && (
            <>
              <button
                type="button"
                className="swam-icon-btn lightbox-nav lightbox-prev w-12 h-12"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="Previous image"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                className="swam-icon-btn lightbox-nav lightbox-next w-12 h-12"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="Next image"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
