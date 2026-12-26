"use client";

import { useRef, useState } from "react";
import LightboxModal from "./LightboxModal";

function GalleryIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2.2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="M21 15.5l-4.5-4.5L7 20" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function GalleryCategoryGrid({ categories = [] }) {
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const triggerRef = useRef(null);

  const activeCategory = categories.find((cat) => cat.id === activeCategoryId) || null;
  const isOpen = Boolean(activeCategory && activeCategory.images.length > 0);

  const handleOpen = (category, el) => {
    if (!category.images.length) return;
    triggerRef.current = el;
    setActiveCategoryId(category.id);
    setCurrentIndex(0);
  };

  const handleClose = () => {
    setActiveCategoryId(null);
    setCurrentIndex(0);
  };

  return (
    <>
      <div className="gal-grid">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className="gal-card"
            aria-haspopup="dialog"
            aria-label={`Open ${category.label} gallery`}
            onClick={(e) => handleOpen(category, e.currentTarget)}
          >
            {category.cover && (
              <img src={category.cover} alt={category.label} loading="lazy" />
            )}
            <span className="gal-overlay" aria-hidden="true" />
            <span className="gal-bar">
              <span className="gal-label">
                <GalleryIcon />
                <span>{category.label}</span>
              </span>
              <span className="gal-arrow" aria-hidden="true">
                <ArrowRightIcon />
              </span>
            </span>
          </button>
        ))}
      </div>

      <LightboxModal
        isOpen={isOpen}
        items={activeCategory ? activeCategory.images : []}
        currentIndex={currentIndex}
        onClose={handleClose}
        onIndexChange={setCurrentIndex}
        ariaLabel={activeCategory ? `${activeCategory.label} gallery` : "Gallery viewer"}
        returnFocusRef={triggerRef}
      />
    </>
  );
}
