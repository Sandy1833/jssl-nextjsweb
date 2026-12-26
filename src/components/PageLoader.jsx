"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function PageLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [progressKey, setProgressKey] = useState(0);
  const hideTimerRef = useRef(null);
  const safetyTimerRef = useRef(null);
  const prevPathnameRef = useRef(pathname);

  const clearTimers = () => {
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  };

  // Initial page load reveal & fade-out
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reduced ? 120 : 680;

    hideTimerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, delay);

    return () => clearTimers();
  }, []);

  // Route transition complete: fade out quickly once pathname updates
  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reduced ? 80 : 320;

    clearTimers();
    hideTimerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, delay);
  }, [pathname]);

  // Intercept same-origin internal link clicks so the loader appears cleanly during transitions
  useEffect(() => {
    const handleClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = e.target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      if (/^(mailto:|tel:|javascript:)/i.test(href)) return;
      if (href.startsWith("#")) return;

      let url;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      clearTimers();
      setProgressKey((prev) => prev + 1);
      setVisible(true);

      // Safety fallback in case navigation is aborted or handled client-side without pathname change
      safetyTimerRef.current = window.setTimeout(() => {
        setVisible(false);
      }, 2500);
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <div
      className={`jssl-loader${visible ? " is-visible" : ""}`}
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
      aria-label="Loading"
    >
      <div className="jssl-loader-grid" aria-hidden="true" />
      <div className="jssl-loader-core" key={progressKey}>
        <svg
          className="jssl-beam-svg"
          viewBox="0 0 120 72"
          fill="none"
          aria-hidden="true"
        >
          {/* Minimalist structural I-beam cross-section + blueprint framing */}
          <path
            className="jssl-beam-line"
            d="M18 14 H102 V24 H67 V48 H102 V58 H18 V48 H53 V24 H18 Z"
          />
          <line className="jssl-beam-accent" x1="8" y1="6" x2="112" y2="6" />
          <line className="jssl-beam-accent" x1="8" y1="66" x2="112" y2="66" />
          <line className="jssl-beam-tick" x1="60" y1="14" x2="60" y2="58" />
        </svg>

        <div className="jssl-loader-mark" aria-hidden="true">
          J<span>|</span>S<span>|</span>S<span>|</span>L
        </div>

        <div className="jssl-loader-rail" aria-hidden="true">
          <div className="jssl-loader-bar" />
        </div>
      </div>
    </div>
  );
}
