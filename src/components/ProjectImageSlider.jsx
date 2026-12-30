"use client";

import { useEffect, useRef, useState } from "react";
import LightboxModal from "./LightboxModal";

const AUTOPLAY_INTERVAL_MS = 4000;

export default function ProjectImageSlider({ images = [], title = "Project" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const zoomBtnRef = useRef(null);

  const total = images.length;
  const hasMultiple = total > 1;
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    const frameId = window.requestAnimationFrame(handleChange);
    mediaQuery.addEventListener("change", handleChange);
    return () => {
      window.cancelAnimationFrame(frameId);
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  useEffect(() => {
    if (!hasMultiple || isHovered || isLightboxOpen || prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [hasMultiple, isHovered, isLightboxOpen, prefersReducedMotion, total]);

  const openLightbox = (startIndex = safeIndex) => {
    if (total === 0) return;
    setLightboxIndex(startIndex);
    setIsLightboxOpen(true);
  };

  if (total === 0) {
    return null;
  }

  return (
    <div
      className="pd-media"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="pd-frame"
        role={hasMultiple ? "region" : undefined}
        aria-roledescription={hasMultiple ? "carousel" : undefined}
        aria-label={hasMultiple ? `${title} photos` : undefined}
      >
        <button
          type="button"
          className="pd-stage"
          onClick={() => openLightbox(safeIndex)}
          aria-label={`Open full-size image ${safeIndex + 1} of ${total} for ${title}`}
        >
          {images.map((item, idx) => {
            const isActive = idx === safeIndex;
            return (
              <img
                key={item.src}
                src={item.src}
                alt={item.alt || title}
                className={`pd-slide-img${isActive ? " is-active" : ""}`}
                aria-hidden={!isActive}
              />
            );
          })}
        </button>

        <button
          ref={zoomBtnRef}
          type="button"
          className="pd-zoom"
          aria-label={`Zoom image for ${title}`}
          aria-haspopup="dialog"
          onClick={() => openLightbox(safeIndex)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M20 20l-4.2-4.2M11 8.5v5M8.5 11h5" />
          </svg>
        </button>
      </div>

      {hasMultiple && (
        <div className="pd-dots" role="tablist" aria-label="Slide pagination">
          {images.map((item, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View slide ${idx + 1} of ${total}`}
                className={`pd-dot${isActive ? " is-active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              />
            );
          })}
        </div>
      )}

      <LightboxModal
        isOpen={isLightboxOpen}
        items={images}
        currentIndex={lightboxIndex}
        onClose={() => setIsLightboxOpen(false)}
        onIndexChange={setLightboxIndex}
        ariaLabel={`${title} image viewer`}
        returnFocusRef={zoomBtnRef}
      />
    </div>
  );
}
