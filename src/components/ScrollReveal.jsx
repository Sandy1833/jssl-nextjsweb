"use client";

import { useEffect, useRef, useState } from "react";

const READY_CLASS_MAP = {
  eh: "eh-ready",
  rv: "rv-ready",
  hm: "hm-ready",
};

const BASE_CLASS_MAP = {
  eh: "eh-rv",
  rv: "rv",
  hm: "hm-rv",
};

const VARIANT_CLASS_MAP = {
  up: "",
  left: "hm-l",
  right: "hm-r",
  zoom: "hm-z",
};

export default function ScrollReveal({
  as: Tag = "div",
  system = "eh",
  variant = "up",
  delay = 0,
  threshold = 0.15,
  rootMargin = "0px 0px -40px 0px",
  cleanupAfterReveal = false,
  className = "",
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [cleaned, setCleaned] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const readyClass = READY_CLASS_MAP[system] || READY_CLASS_MAP.eh;
    document.documentElement.classList.add(readyClass);

    let cleanupTimer;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setRevealed(true);
          observer.unobserve(entry.target);

          if (cleanupAfterReveal) {
            cleanupTimer = window.setTimeout(() => {
              setCleaned(true);
            }, 1100 + delay * 1000);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (cleanupTimer) window.clearTimeout(cleanupTimer);
    };
  }, [system, threshold, rootMargin, cleanupAfterReveal, delay]);

  const baseClass = BASE_CLASS_MAP[system] || BASE_CLASS_MAP.eh;
  const variantClass = system === "hm" ? VARIANT_CLASS_MAP[variant] || "" : "";

  const classes = [
    className,
    !cleaned ? baseClass : "",
    !cleaned ? variantClass : "",
    !cleaned && revealed ? "in" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const mergedStyle =
    !cleaned && delay
      ? { "--d": `${Number(delay).toFixed(2)}s`, ...style }
      : style;

  return (
    <Tag ref={ref} className={classes || undefined} style={mergedStyle} {...rest}>
      {children}
    </Tag>
  );
}
