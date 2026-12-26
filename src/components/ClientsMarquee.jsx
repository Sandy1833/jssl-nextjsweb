"use client";

export default function ClientsMarquee({ items = [] }) {
  if (!items.length) return null;

  const renderGroup = (isDuplicate = false) => (
    <div className="mgroup" aria-hidden={isDuplicate ? "true" : undefined}>
      {items.map((item, idx) => (
        <div className={`lg${item.className ? ` ${item.className}` : ""}`} key={`${isDuplicate ? "dup" : "orig"}-${item.src}-${idx}`}>
          <img src={item.src} alt={isDuplicate ? "" : item.alt || ""} />
        </div>
      ))}
    </div>
  );

  return (
    <div className="marquee">
      <div className="mtrack">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}
