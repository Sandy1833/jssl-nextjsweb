"use client";

import { useState } from "react";
import HorizontalSlider from "./HorizontalSlider";

export default function ProcessTabs({ tabs = [] }) {
  const [activeId, setActiveId] = useState(tabs[0]?.id || "");
  const [openCardKey, setOpenCardKey] = useState(null);

  if (!tabs.length) return null;

  const handleTabChange = (id) => {
    if (id === activeId) return;
    setActiveId(id);
    setOpenCardKey(null);
  };

  const handleCardClick = (key) => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: none)").matches) return;
    setOpenCardKey((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <div className="ex-tabs" role="tablist">
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={tab.id}
              className={`ex-tab${isActive ? " on" : ""}`}
              onClick={() => handleTabChange(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="ex-stage">
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <div
              key={tab.id}
              id={tab.id}
              role="tabpanel"
              className={`ex-panel${isActive ? " on" : ""}`}
              hidden={!isActive}
            >
              {isActive && (
                <HorizontalSlider id={tab.sliderId || tab.id} className="ex-slider" arrowVariant="ex-arrow">
                  {tab.cards.map((card, idx) => {
                    const cardKey = `${tab.id}-${idx}`;
                    const isOpen = openCardKey === cardKey;
                    return (
                      <article
                        key={cardKey}
                        className={`ex-card${isOpen ? " open" : ""}`}
                        tabIndex={0}
                        onClick={() => handleCardClick(cardKey)}
                      >
                        <div className="ex-front">
                          {card.iconSrc ? <img src={card.iconSrc} alt="" /> : card.iconSvg}
                          <b>{card.title}</b>
                        </div>
                        <div className="ex-back">
                          <h4>{card.title}</h4>
                          <p>{card.description}</p>
                        </div>
                      </article>
                    );
                  })}
                </HorizontalSlider>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
