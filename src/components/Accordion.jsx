"use client";

import { useId, useState } from "react";
import ScrollReveal from "./ScrollReveal";

/**
 * Reusable single-open accordion supporting both:
 * - variant="careers" (.ac / .ac-item / .ac-head / .ac-title / .ac-plus / .ac-body / .ac-in)
 * - variant="investors" (.iv / .iv-item / .iv-head / .iv-title / .iv-plus / .iv-body / .iv-in)
 */
export default function Accordion({
  items = [],
  variant = "careers",
  defaultOpenIndex = 0,
  ariaLabel,
  reveal = true,
}) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);

  const prefix = variant === "investors" ? "iv" : "ac";

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section className={prefix} aria-label={ariaLabel}>
      {items.map((item, idx) => {
        const isOpen = idx === openIndex;
        const bodyId = `${baseId}-${prefix}-${idx}`;
        const itemStyle = item.bgImage
          ? { backgroundImage: `url('${item.bgImage}')`, backgroundSize: "cover", backgroundPosition: "center" }
          : undefined;
        const delay = idx * (variant === "investors" ? 0.1 : 0.08);

        const Inner = (
          <>
            <button
              className={`${prefix}-head`}
              type="button"
              aria-expanded={isOpen}
              aria-controls={bodyId}
              onClick={() => handleToggle(idx)}
            >
              <span className="wrap">
                <span className={`${prefix}-title`}>{item.title}</span>
              </span>
              <i className={`${prefix}-plus`} aria-hidden="true" />
            </button>
            <div className={`${prefix}-body`} id={bodyId}>
              <div className={`${prefix}-in`}>
                <div className="wrap">{item.content}</div>
              </div>
            </div>
          </>
        );

        if (reveal) {
          return (
            <ScrollReveal
              as="article"
              key={item.id || item.title}
              className={`${prefix}-item${isOpen ? " open" : ""}`}
              delay={delay}
              style={itemStyle}
            >
              {Inner}
            </ScrollReveal>
          );
        }

        return (
          <article
            key={item.id || item.title}
            className={`${prefix}-item${isOpen ? " open" : ""}`}
            style={itemStyle}
          >
            {Inner}
          </article>
        );
      })}
    </section>
  );
}
