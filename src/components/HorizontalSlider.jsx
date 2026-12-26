"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";

function PrevCircIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 7l-5 5 5 5M9 12h8" />
    </svg>
  );
}

function NextCircIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 7l5 5-5 5M7 12h8" />
    </svg>
  );
}

function PrevChevIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15 4l-8 8 8 8" />
    </svg>
  );
}

function NextChevIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 4l8 8-8 8" />
    </svg>
  );
}

/**
 * Reusable horizontal slider covering:
 * - Home projects carousel (arrowVariant="carousel")
 * - About Us #vp / #team / #ehs sliders (arrowVariant="circ")
 * - Expertise #pre / #post & Manufacturing #fb sliders (arrowVariant="ex-arrow")
 * - Investors #ar / #gm / #or sliders (arrowVariant="iv-arrow")
 */
export default function HorizontalSlider({
  id,
  className = "",
  trackClassName = "ab-track",
  arrowVariant = "ex-arrow",
  showArrows = true,
  controlsHeader,
  onSlideChange,
  dragThreshold = 50,
  children,
}) {
  const sliderRef = useRef(null);
  const trackRef = useRef(null);
  const pointerStartXRef = useRef(null);
  const didDragRef = useRef(false);

  const items = Children.toArray(children);
  const itemCount = items.length;

  const [index, setIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(Math.max(0, itemCount - 1));
  const [offsetPx, setOffsetPx] = useState(0);

  const measureAndClamp = useCallback(
    (targetIdx) => {
      const root = sliderRef.current;
      const track = trackRef.current;
      if (!root || !track || !track.children.length) return;

      const styles = window.getComputedStyle(root);
      const trackStyles = window.getComputedStyle(track);
      const perView = parseInt(styles.getPropertyValue("--per"), 10) || 1;
      const gap = parseFloat(trackStyles.columnGap || trackStyles.gap) || 0;
      const firstWidth = track.children[0].offsetWidth;

      const nextMax = Math.max(0, itemCount - perView);
      const clamped = Math.min(Math.max(targetIdx, 0), nextMax);

      setMaxIndex(nextMax);
      setIndex(clamped);
      setOffsetPx(clamped * (firstWidth + gap));

      if (onSlideChange) {
        onSlideChange(clamped);
      }
    },
    [itemCount, onSlideChange]
  );

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => measureAndClamp(index));
    const handleResize = () => measureAndClamp(index);
    window.addEventListener("resize", handleResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [index, measureAndClamp]);

  const go = (delta) => {
    measureAndClamp(index + delta);
  };

  const handlePointerDown = (e) => {
    pointerStartXRef.current = e.clientX;
    didDragRef.current = false;
  };

  const handlePointerUp = (e) => {
    if (pointerStartXRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;

    if (Math.abs(dx) > 10) {
      didDragRef.current = true;
    }
    if (Math.abs(dx) > dragThreshold) {
      go(dx < 0 ? 1 : -1);
    }
  };

  const handleClickCapture = (e) => {
    if (didDragRef.current) {
      e.preventDefault();
      e.stopPropagation();
      didDragRef.current = false;
    }
  };

  const isStart = index <= 0;
  const isEnd = index >= maxIndex;

  if (arrowVariant === "carousel") {
    return (
      <>
        {controlsHeader && (
          <div className="proj-head">
            {controlsHeader}
            <div className="mini-arrows">
              <button
                type="button"
                className="circ"
                onClick={() => go(-1)}
                disabled={isStart}
                aria-label="Previous"
              >
                <PrevCircIcon />
              </button>
              <button
                type="button"
                className="circ"
                onClick={() => go(1)}
                disabled={isEnd}
                aria-label="Next"
              >
                <NextCircIcon />
              </button>
            </div>
          </div>
        )}
        <div className={`carousel ${className}`.trim()}>
          {showArrows && (
            <button
              type="button"
              className="side prev"
              onClick={() => go(-1)}
              disabled={isStart}
              aria-label="Previous"
            >
              <PrevChevIcon />
            </button>
          )}
          <div
            className="viewport"
            id={id}
            ref={sliderRef}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onClickCapture={handleClickCapture}
          >
            <div
              className="track"
              ref={trackRef}
              style={{ transform: `translateX(${-offsetPx}px)` }}
            >
              {items}
            </div>
          </div>
          {showArrows && (
            <button
              type="button"
              className="side next"
              onClick={() => go(1)}
              disabled={isEnd}
              aria-label="Next"
            >
              <NextChevIcon />
            </button>
          )}
        </div>
      </>
    );
  }

  const sliderElement = (
    <div
      className={`ab-slider ${className}`.trim()}
      id={id}
      ref={sliderRef}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClickCapture={handleClickCapture}
    >
      <div
        className={trackClassName}
        ref={trackRef}
        style={{ transform: `translateX(${-offsetPx}px)` }}
      >
        {items}
      </div>
    </div>
  );

  if (arrowVariant === "circ") {
    const arrows = showArrows ? (
      <div className={controlsHeader ? "ab-team-arrows" : "ab-arrows"}>
        <button
          type="button"
          className="circ"
          onClick={() => go(-1)}
          disabled={isStart}
          aria-label="Previous"
        >
          <PrevCircIcon />
        </button>
        <button
          type="button"
          className="circ"
          onClick={() => go(1)}
          disabled={isEnd}
          aria-label="Next"
        >
          <NextCircIcon />
        </button>
      </div>
    ) : null;

    return (
      <>
        {controlsHeader ? (
          <div className="ab-team-head">
            {controlsHeader}
            {arrows}
          </div>
        ) : (
          arrows
        )}
        {sliderElement}
      </>
    );
  }

  if (arrowVariant === "none") {
    return sliderElement;
  }

  const arrowClass = arrowVariant === "iv-arrow" ? "iv-arrow" : "ex-arrow";

  return (
    <>
      {showArrows && (
        <button
          type="button"
          className={`${arrowClass} prev`}
          onClick={() => go(-1)}
          disabled={isStart}
          aria-label="Previous"
        >
          <PrevChevIcon />
        </button>
      )}
      {sliderElement}
      {showArrows && (
        <button
          type="button"
          className={`${arrowClass} next`}
          onClick={() => go(1)}
          disabled={isEnd}
          aria-label="Next"
        >
          <NextChevIcon />
        </button>
      )}
    </>
  );
}
