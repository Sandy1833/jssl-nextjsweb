"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function TopProgressBar() {
  const pathname = usePathname();
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "completing"
  const prevPathnameRef = useRef(pathname);
  const timerRef = useRef(null);
  const safetyRef = useRef(null);

  const clearTimers = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (safetyRef.current) {
      window.clearTimeout(safetyRef.current);
      safetyRef.current = null;
    }
  };

  // Start bar on internal <Link> clicks
  useEffect(() => {
    const handleClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = e.target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      if (/^(mailto:|tel:|javascript:)/i.test(href) || href.startsWith("#")) return;

      let url;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      clearTimers();
      setStatus("loading");

      safetyRef.current = window.setTimeout(() => {
        setStatus("completing");
        timerRef.current = window.setTimeout(() => setStatus("idle"), 260);
      }, 3000);
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
      clearTimers();
    };
  }, []);

  // Complete to 100% and fade out once pathname updates
  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    clearTimers();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finishDelay = reduced ? 60 : 220;
    const hideDelay = reduced ? 120 : 480;

    timerRef.current = window.setTimeout(() => {
      setStatus("completing");
      safetyRef.current = window.setTimeout(() => {
        setStatus("idle");
      }, hideDelay - finishDelay);
    }, finishDelay);
  }, [pathname]);

  return (
    <div
      className={`top-progress-bar is-${status}`}
      aria-hidden="true"
    >
      <div className="top-progress-fill" />
    </div>
  );
}
