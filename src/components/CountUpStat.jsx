"use client";

import { useEffect, useRef, useState } from "react";

function formatValue(value, locale, suffix) {
  const num = locale ? value.toLocaleString(locale) : String(value);
  return `${num}${suffix}`;
}

export default function CountUpStat({
  as: Tag = "b",
  to,
  suffix = "",
  duration = 1400,
  locale,
  suffixAtEndOnly = false,
  threshold = 0.4,
  className,
  ...rest
}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(() => formatValue(to, locale, suffix));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = null;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();

          let start = null;
          const step = (timestamp) => {
            if (start === null) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(to * eased);
            const activeSuffix = suffixAtEndOnly ? (progress === 1 ? suffix : "") : suffix;
            setDisplay(formatValue(current, locale, activeSuffix));

            if (progress < 1) {
              rafId = window.requestAnimationFrame(step);
            }
          };

          rafId = window.requestAnimationFrame(step);
        });
      },
      { threshold }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [to, suffix, duration, locale, suffixAtEndOnly, threshold]);

  return (
    <Tag ref={ref} className={className} data-to={to} data-suf={suffix} {...rest}>
      {display}
    </Tag>
  );
}
