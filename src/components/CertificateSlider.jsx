"use client";

import { useRef, useState } from "react";
import HorizontalSlider from "./HorizontalSlider";
import LightboxModal from "./LightboxModal";

function ZoomIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-5-5M11 8v6M8 11h6" />
    </svg>
  );
}

export default function CertificateSlider({
  heading = (
    <>
      Certifications &amp;
      <br />
      Approvals:
    </>
  ),
  showHeading = true,
  items = [],
  sliderId = "fb",
  stageClassName = "mf-stage",
  sliderClassName = "ex-slider",
  arrowVariant = "ex-arrow",
  hintText = "Click on a certificate to view it in full",
  hintClassName = "fb-hint",
  cardClassName = "fb-card",
  picClassName = "fb-pic",
  zoomClassName = "fb-zoom",
  ariaLabel = "Certificate viewer",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const triggerRef = useRef(null);

  const lightboxItems = items.map((item) => ({
    src: item.fullSrc || item.src,
    title: item.title,
    alt: item.alt || item.title,
  }));

  const handleOpen = (idx, el) => {
    triggerRef.current = el;
    setCurrentIndex(idx);
    setIsOpen(true);
  };

  return (
    <>
      {showHeading && <h2>{heading}</h2>}
      {hintText && (
        <p className={hintClassName}>
          <ZoomIcon />
          {hintText}
        </p>
      )}

      <div className={stageClassName}>
        <HorizontalSlider id={sliderId} className={sliderClassName} arrowVariant={arrowVariant}>
          {items.map((item, idx) => (
            <a
              key={`${item.title}-${idx}`}
              href={item.fullSrc || item.src}
              className={cardClassName}
              aria-haspopup="dialog"
              onClick={(e) => {
                e.preventDefault();
                handleOpen(idx, e.currentTarget);
              }}
            >
              <span className={picClassName}>
                <img src={item.src} alt={item.alt || item.title} draggable={false} />
                <span className={zoomClassName}>
                  <ZoomIcon />
                  <em>Click to view</em>
                </span>
              </span>
              <b>{item.title}</b>
            </a>
          ))}
        </HorizontalSlider>
      </div>

      <LightboxModal
        isOpen={isOpen}
        items={lightboxItems}
        currentIndex={currentIndex}
        onClose={() => setIsOpen(false)}
        onIndexChange={setCurrentIndex}
        ariaLabel={ariaLabel}
        returnFocusRef={triggerRef}
      />
    </>
  );
}
