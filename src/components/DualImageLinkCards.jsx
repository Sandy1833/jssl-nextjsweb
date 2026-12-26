import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

function CircleArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12h8M12 8l4 4-4 4" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A15 15 0 013 5a2 2 0 012-2z" />
    </svg>
  );
}

function PillArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 7l5 5-5 5" />
    </svg>
  );
}

/**
 * Shared 2-column image link cards used on Contact, Expertise, Fabrication, and Erection pages.
 */
export default function DualImageLinkCards({ cards = [], className = "" }) {
  return (
    <section className={`ct-loc ${className}`.trim()}>
      <div className="wrap ct-grid">
        {cards.map((card, idx) => {
          const isExternal = Boolean(card.external);
          const mediaInner = (
            <>
              <img src={card.image} alt={card.alt} />
              <h2>{card.title}</h2>
              <i className="ct-go" aria-hidden="true">
                <CircleArrowIcon />
              </i>
            </>
          );

          return (
            <ScrollReveal
              as="article"
              key={card.href + idx}
              className="ct-card"
              system="eh"
              delay={idx * 0.12}
            >
              {isExternal ? (
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-img"
                >
                  {mediaInner}
                </a>
              ) : (
                <Link href={card.href} className="ct-img">
                  {mediaInner}
                </Link>
              )}

              {card.address && <address>{card.address}</address>}

              {card.phone && card.phoneHref && (
                <a href={card.phoneHref} className="ct-ph">
                  <PhoneIcon />
                  <span>{card.phone}</span>
                </a>
              )}

              {card.mapHref && (
                <a
                  href={card.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill ct-map"
                >
                  {card.mapLabel || "VIEW MAP"}{" "}
                  <i aria-hidden="true">
                    <PillArrowIcon />
                  </i>
                </a>
              )}
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
