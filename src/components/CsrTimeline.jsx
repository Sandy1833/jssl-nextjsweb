"use client";

import { useEffect, useState } from "react";

export default function CsrTimeline({
  items = [],
  initialActive = 2,
  interval = 3200,
  className = "",
}) {
  const [activeIndex, setActiveIndex] = useState(
    items.length ? Math.min(initialActive, items.length - 1) : 0
  );
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, interval);

    return () => window.clearInterval(timer);
  }, [paused, items.length, interval]);

  if (!items.length) return null;

  return (
    <div
      className={`ab-tl ${className}`.trim()}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {items.map((item, idx) => (
        <button
          key={item.label}
          type="button"
          className={`ab-tl-i${idx === activeIndex ? " on" : ""}`}
          aria-pressed={idx === activeIndex}
          onClick={() => setActiveIndex(idx)}
        >
          <img src={item.icon} alt="" />
          <span className="ab-tl-dot" aria-hidden="true" />
          <span className="ab-tl-lab">{item.label}</span>
        </button>
      ))}
    </div>
  );
}
