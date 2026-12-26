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
  items = [],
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
      <h2>{heading}</h2>
      <p className="fb-hint">
        <ZoomIcon />
        Click on a certificate to view it in full
      </p>

      <div className="mf-stage">
        <HorizontalSlider id="fb" className="ex-slider" arrowVariant="ex-arrow">
          {items.map((item, idx) => (
            <a
              key={`${item.title}-${idx}`}
              href={item.fullSrc || item.src}
              className="fb-card"
              aria-haspopup="dialog"
              onClick={(e) => {
                e.preventDefault();
                handleOpen(idx, e.currentTarget);
              }}
            >
              <span className="fb-pic">
                <img src={item.src} alt={item.alt || item.title} draggable={false} />
                <span className="fb-zoom">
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
        ariaLabel="Certificate viewer"
        returnFocusRef={triggerRef}
      />
    </>
  );
}
