import ScrollReveal from "./ScrollReveal";

/**
 * Shared alternating text + image split section used on EHS, CSR, and Fabrication pages.
 */
export default function SplitSection({
  title,
  lead,
  bullets = [],
  paragraphs = [],
  image,
  imageAlt = "",
  reverse = false,
  gray = false,
  className = "",
  bodyClassName = "",
}) {
  const sectionClasses = [
    "eh-split",
    className,
    reverse ? "rev" : "",
    gray ? "gray" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={sectionClasses}>
      <div className="wrap eh-grid">
        <ScrollReveal className="eh-txt" system="eh">
          {title && <h2 className="eh-h">{title}</h2>}
          {lead && <p className="eh-lead">{lead}</p>}
          {bullets.length > 0 && (
            <ul className="eh-ul">
              {bullets.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}
          {paragraphs.length > 0 && (
            <div className={bodyClassName || undefined}>
              {paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          )}
        </ScrollReveal>

        <ScrollReveal as="figure" className="eh-img" system="eh" delay={0.15}>
          <img src={image} alt={imageAlt} />
        </ScrollReveal>
      </div>
    </section>
  );
}
