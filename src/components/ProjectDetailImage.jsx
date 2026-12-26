"use client";

import { useRef, useState } from "react";
import LightboxModal from "./LightboxModal";

export default function ProjectDetailImage({ src, alt, title }) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);

  return (
    <div className="pd-media">
      <div className="pd-frame">
        <img src={src} alt={alt || title} className="pd-img" />
        <button
          ref={triggerRef}
          type="button"
          className="pd-zoom"
          aria-label={`Zoom image for ${title}`}
          aria-haspopup="dialog"
          onClick={() => setIsOpen(true)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M20 20l-4.2-4.2M11 8.5v5M8.5 11h5" />
          </svg>
        </button>
      </div>

      <LightboxModal
        isOpen={isOpen}
        items={[{ src, alt: alt || title, title }]}
        currentIndex={0}
        onClose={() => setIsOpen(false)}
        ariaLabel={`${title} image viewer`}
        returnFocusRef={triggerRef}
      />
    </div>
  );
}
