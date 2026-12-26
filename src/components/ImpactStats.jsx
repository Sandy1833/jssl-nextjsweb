"use client";

import { useEffect, useRef, useState } from "react";
import CountUpStat from "./CountUpStat";

export default function ImpactStats({
  items = [],
  initialActive = 2,
  interval = 3000,
  id = "nums",
}) {
  const containerRef = useRef(null);
  const timerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(initialActive);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setInView(true);
          observer.disconnect();
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || items.length < 2) return;

    timerRef.current = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, interval);

    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [inView, items.length, interval]);

  const handleSelect = (idx) => {
    setActiveIndex(idx);
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }
    if (items.length >= 2) {
      timerRef.current = window.setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % items.length);
      }, interval);
    }
  };

  return (
    <div className="nums" id={id} ref={containerRef}>
      {items.map((item, idx) => (
        <div
          key={item.label}
          className={`n${idx === activeIndex ? " active" : ""}`}
          role="button"
          tabIndex={0}
          onClick={() => handleSelect(idx)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleSelect(idx);
            }
          }}
        >
          <span className="ico">
            <img className="ico-w" src={item.iconWhite} alt="" />
            <img className="ico-b" src={item.iconBlue} alt="" />
          </span>
          <CountUpStat to={item.to} suffix={item.suffix || ""} duration={1200} />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
