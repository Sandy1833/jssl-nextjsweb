/**
 * Shared icon+title | divider | content row list used on Erection and Expertise pages.
 */
export default function FeatureRowList({ rows = [], className = "" }) {
  return (
    <section className={`feature-list ${className}`.trim()}>
      <div className="wrap">
        {rows.map((row, idx) => (
          <div className="feature-row" key={row.title || idx}>
            <div className="feature-head">
              <img src={row.icon} alt={row.iconAlt || ""} />
              <h3>{row.title}</h3>
            </div>
            <div className="feature-body">
              {row.paragraphs?.map((text, pIdx) => (
                <p key={pIdx}>{text}</p>
              ))}
              {row.bullets && row.bullets.length > 0 && (
                <ul>
                  {row.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}
              {row.afterParagraph && <p style={{ marginTop: "8px" }}>{row.afterParagraph}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
