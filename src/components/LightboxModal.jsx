"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/**
 * Reusable accessible Lightbox Modal via React portal.
 * Supports:
 * - Manufacturing "Certifications & Approvals" slider
 * - Project Detail page image zoom
 * - Keyboard navigation (Escape, ArrowLeft, ArrowRight, Tab focus trap)
 * - Touch swipe left/right
 * - Body scroll lock (.lb-lock) with guaranteed cleanup
 */
export default function LightboxModal({
  isOpen,
  items = [],
  currentIndex = 0,
  onClose,
  onIndexChange,
  ariaLabel = "Image viewer",
  returnFocusRef,
}) {
  const [loadedSrc, setLoadedSrc] = useState(null);
  const closeBtnRef = useRef(null);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const touchStartXRef = useRef(null);

  const count = items.length;
  const safeIndex = count ? ((currentIndex % count) + count) % count : 0;
  const activeItem = count ? items[safeIndex] : null;
  const isReady = activeItem ? loadedSrc === activeItem.src : false;

  const go = useCallback(
    (delta) => {
      if (count < 2 || !onIndexChange) return;
      const next = (safeIndex + delta + count) % count;
      onIndexChange(next);
    },
    [count, safeIndex, onIndexChange]
  );

  // Body scroll lock & initial focus management
  useEffect(() => {
    if (!isOpen) return;

    document.documentElement.classList.add("lb-lock");
    const focusTimer = window.setTimeout(() => {
      if (closeBtnRef.current) closeBtnRef.current.focus();
    }, 0);

    const opener = returnFocusRef?.current || document.activeElement;

    return () => {
      window.clearTimeout(focusTimer);
      document.documentElement.classList.remove("lb-lock");
      if (opener && typeof opener.focus === "function") {
        opener.focus();
      }
    };
  }, [isOpen, returnFocusRef]);

  // Keyboard navigation + focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (onClose) onClose();
      } else if (e.key === "ArrowLeft") {
        go(-1);
      } else if (e.key === "ArrowRight") {
        go(1);
      } else if (e.key === "Tab") {
        const focusable = [closeBtnRef.current, prevBtnRef.current, nextBtnRef.current].filter(
          (el) => el && !el.hidden
        );
        if (!focusable.length) return;
        const idx = focusable.indexOf(document.activeElement);
        e.preventDefault();
        const nextIdx = (idx + (e.shiftKey ? -1 : 1) + focusable.length) % focusable.length;
        focusable[nextIdx].focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, go]);

  if (!isOpen || !activeItem || typeof document === "undefined") {
    return null;
  }

  const handleBackdropClick = (e) => {
    if (!e.target.closest(".lb-fig, .lb-nav, .lb-close")) {
      if (onClose) onClose();
    }
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 50) {
      go(dx < 0 ? 1 : -1);
    }
  };

  return createPortal(
    <div
      className={`lb open${!isReady ? " loading" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={handleBackdropClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <button
        ref={closeBtnRef}
        className="lb-close"
        type="button"
        aria-label="Close"
        onClick={onClose}
      >
        <CloseIcon />
      </button>

      {count > 1 && (
        <button
          ref={prevBtnRef}
          className="lb-nav prev"
          type="button"
          aria-label="Previous"
          onClick={() => go(-1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 4l-8 8 8 8" />
          </svg>
        </button>
      )}

      <figure className="lb-fig">
        <img
          key={activeItem.src}
          className={`lb-img${isReady ? " ready" : ""}`}
          src={activeItem.src}
          alt={activeItem.alt || activeItem.title || ""}
          onLoad={() => setLoadedSrc(activeItem.src)}
          onError={() => setLoadedSrc(activeItem.src)}
        />
        {(activeItem.title || count > 1) && (
          <figcaption className="lb-cap">
            {activeItem.title}
            {count > 1 && (
              <small>
                {safeIndex + 1} / {count}
              </small>
            )}
          </figcaption>
        )}
      </figure>

      {count > 1 && (
        <button
          ref={nextBtnRef}
          className="lb-nav next"
          type="button"
          aria-label="Next"
          onClick={() => go(1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 4l8 8-8 8" />
          </svg>
        </button>
      )}

      <span className="lb-spin" aria-hidden="true" />
    </div>,
    document.body
  );
}
