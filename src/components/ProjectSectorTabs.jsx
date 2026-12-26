"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function ProjectSectorTabs({ sectors = [], externalLink }) {
  const [openId, setOpenId] = useState(null);
  const headRefs = useRef({});
  const cardListRefs = useRef({});
  const tabRefs = useRef({});

  // Sync deep link hash (#real-estate, #industrial, #infrastructure)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash && sectors.some((s) => s.id === hash)) {
        setOpenId(hash);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [sectors]);

  // Escape key collapses open sector
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenId(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Scroll card list back to top & scroll sector into view on mobile
  useEffect(() => {
    if (!openId) return;
    const listEl = cardListRefs.current[openId];
    if (listEl) listEl.scrollTop = 0;

    if (window.innerWidth <= 800) {
      const timer = window.setTimeout(() => {
        const tabEl = tabRefs.current[openId];
        if (tabEl) tabEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 350);
      return () => window.clearTimeout(timer);
    }
  }, [openId]);

  const handleClose = (id) => {
    setOpenId(null);
    const btn = headRefs.current[id];
    if (btn) btn.focus();
  };

  return (
    <div className={`pj-tabs${openId ? " has-open" : ""}`} id="pjTabs">
      {sectors.map((sector) => {
        const isOpen = openId === sector.id;
        return (
          <article
            key={sector.id}
            id={sector.id}
            className={`pj-tab${isOpen ? " open" : ""}`}
            ref={(el) => {
              tabRefs.current[sector.id] = el;
            }}
          >
            <span
              className="pj-img"
              style={{
                backgroundImage: `url('${sector.image}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <button
              ref={(el) => {
                headRefs.current[sector.id] = el;
              }}
              className="pj-head"
              type="button"
              aria-expanded={isOpen}
              aria-controls={`pj-${sector.id}`}
              onClick={() => setOpenId(sector.id)}
            >
              <span>{sector.label}</span>
            </button>

            <div
              className="pj-list"
              id={`pj-${sector.id}`}
              role="region"
              aria-label={`${sector.label} projects`}
            >
              <div className="pj-top">
                <h2>{sector.label}</h2>
                <button
                  className="pj-close"
                  type="button"
                  aria-label={`Close ${sector.label}`}
                  onClick={() => handleClose(sector.id)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <div
                className="pj-cards"
                ref={(el) => {
                  cardListRefs.current[sector.id] = el;
                }}
              >
                {sector.projects.map((project, idx) => (
                  <Link
                    key={project.href || project.slug || idx}
                    className="pj-card"
                    href={project.href || `/projects/${sector.id}/${project.slug}`}
                    style={{ "--i": idx }}
                  >
                    <span className="pj-pic">
                      <img loading="lazy" src={project.image} alt={project.title} />
                    </span>
                    <h3>{project.title}</h3>
                    <p>{project.location}</p>
                  </Link>
                ))}
              </div>
            </div>
          </article>
        );
      })}

      {externalLink && (
        <a
          className="pj-tab pj-ext"
          href={externalLink.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span
            className="pj-img"
            style={{
              backgroundImage: `url('${externalLink.image}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <span className="pj-head">
            <span>{externalLink.label}</span>
          </span>
          <i className="pj-out" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </i>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}
