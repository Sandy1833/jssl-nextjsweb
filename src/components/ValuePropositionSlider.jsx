"use client";

import { useCallback, useState } from "react";
import HorizontalSlider from "./HorizontalSlider";

export default function ValuePropositionSlider({ items = [], id = "vp" }) {
  const [activeIndex, setActiveIndex] = useState(items.length > 1 ? 1 : 0);

  const handleSlideChange = useCallback(
    (slideIdx) => {
      if (!items.length) return;
      setActiveIndex(Math.min(slideIdx + 1, items.length - 1));
    },
    [items.length]
  );

  return (
    <HorizontalSlider id={id} arrowVariant="circ" onSlideChange={handleSlideChange}>
      {items.map((item, idx) => (
        <article
          key={`${item.title}-${idx}`}
          className={`vp-item${idx === activeIndex ? " active" : ""}`}
          onMouseEnter={() => setActiveIndex(idx)}
          onClick={() => setActiveIndex(idx)}
        >
          <img src={item.src} alt={item.alt || item.title} />
          <h4>{item.title}</h4>
        </article>
      ))}
    </HorizontalSlider>
  );
}
