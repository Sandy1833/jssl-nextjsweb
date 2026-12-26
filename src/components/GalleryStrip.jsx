"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function GalleryStrip({
  id,
  items = [],
  showArrows = false,
  className = "",
}) {
  const stripRef = useRef(null);
  const itemRefs = useRef([]);
  const hoveringRef = useRef(false);
  const dragStateRef = useRef({ down: false, moved: false, startX: 0, scrollLeft: 0 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [dragging, setDragging] = useState(false);

  const findFirstVisible = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return 0;
    let best = 0;
    let minDist = Infinity;

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const dist = Math.abs(el.offsetLeft - strip.scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        best = idx;
      }
    });

    return best;
  }, []);

  const syncActive = useCallback(() => {
    if (!hoveringRef.current) {
      setActiveIndex(findFirstVisible());
    }
  }, [findFirstVisible]);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    const handlePointerMove = (e) => {
      const state = dragStateRef.current;
      if (!state.down) return;
      const dx = e.clientX - state.startX;
      if (Math.abs(dx) > 5) {
        state.moved = true;
        setDragging(true);
      }
      strip.scrollLeft = state.scrollLeft - dx;
    };

    const handlePointerUp = () => {
      if (!dragStateRef.current.down) return;
      dragStateRef.current.down = false;
      setDragging(false);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("resize", syncActive);
    strip.addEventListener("scroll", syncActive, { passive: true });

    const rafId = window.requestAnimationFrame(syncActive);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("resize", syncActive);
      strip.removeEventListener("scroll", syncActive);
    };
  }, [syncActive]);

  const handlePointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    const strip = stripRef.current;
    if (!strip) return;
    dragStateRef.current = {
      down: true,
      moved: false,
      startX: e.clientX,
      scrollLeft: strip.scrollLeft,
    };
  };

  const handleItemClick = (idx) => {
    if (dragStateRef.current.moved) return;
    setActiveIndex(idx);
    const el = itemRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  const scrollByDir = (dir) => {
    const strip = stripRef.current;
    const first = itemRefs.current[0];
    if (!strip || !first) return;
    strip.scrollBy({ left: dir * first.offsetWidth, behavior: "smooth" });
  };

  return (
    <div className={className || undefined}>
      {showArrows && (
        <div className="wrap mf-arrows">
          <button
            type="button"
            className="circ"
            onClick={() => scrollByDir(-1)}
            aria-label="Previous"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 7l-5 5 5 5M9 12h8" />
            </svg>
          </button>
          <button
            type="button"
            className="circ"
            onClick={() => scrollByDir(1)}
            aria-label="Next"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M10 7l5 5-5 5M7 12h8" />
            </svg>
          </button>
        </div>
      )}

      <div className="ab-gwrap">
        <div
          className={`ab-gstrip${dragging ? " drag" : ""}`}
          id={id}
          ref={stripRef}
          onPointerDown={handlePointerDown}
        >
          {items.map((item, idx) => (
            <figure
              key={`${item.src}-${idx}`}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={`ab-gitem${idx === activeIndex ? " on" : ""}`}
              onMouseEnter={() => {
                hoveringRef.current = true;
                setActiveIndex(idx);
              }}
              onMouseLeave={() => {
                hoveringRef.current = false;
                syncActive();
              }}
              onClick={() => handleItemClick(idx)}
            >
              <img src={item.src} alt={item.alt || ""} draggable={false} />
              {item.caption && <figcaption className="ab-gcap">{item.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
