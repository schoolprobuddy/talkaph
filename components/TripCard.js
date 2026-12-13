import { KLOOK } from "../lib/klook.mjs";
import { TRIP_CARDS } from "../lib/guide-photos.mjs";

const cardStyle = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(251,191,36,0.35)",
  borderRadius: "1.25rem",
  padding: "0.85rem",
  display: "grid",
  gap: "0.7rem",
  alignContent: "start",
};

const kicker = {
  color: "#fbbf24",
  fontWeight: "800",
  fontSize: "0.75rem",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  margin: 0,
};

const creditStyle = {
  color: "#94a3b8",
  fontSize: "0.75rem",
  lineHeight: 1.45,
  margin: "0.4rem 0 0",
};

const creditLink = { color: "#cbd5e1" };

const buttonStyle = {
  display: "inline-block",
  background: "#fbbf24",
  color: "#0f172a",
  fontWeight: "800",
  textDecoration: "none",
  textAlign: "center",
  borderRadius: "999px",
  padding: "0.75rem 1rem",
};

export function TripCards({ ids }) {
  const cards = ids.map((id) => TRIP_CARDS.find((card) => card.id === id));
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "1rem",
      margin: "0.25rem 0 0.75rem",
    }}>
      {cards.map((card) => {
        const href = KLOOK[card.klookKey];
        const label = `See things to do in ${card.city} on Klook`;
        return (
          <article key={card.id} data-trip-card={card.id} style={cardStyle}>
            <p style={kicker}>Plan your trip</p>
            {card.photos.map((photo) => (
              <figure key={photo.src} style={{ margin: 0 }}>
                <a href={href} target="_blank" rel="sponsored nofollow noopener" aria-label={label} style={{ display: "block" }}>
                  <img
                    src={photo.src}
                    width={photo.width}
                    height={photo.height}
                    alt={photo.alt}
                    loading="lazy"
                    style={{ width: "100%", height: "auto", display: "block", borderRadius: "0.85rem" }}
                  />
                </a>
                <figcaption style={creditStyle}>
                  Photo: {photo.author}
                  {", "}
                  <a href={photo.sourceUrl} style={creditLink}>{photo.sourceName}</a>
                  {", "}
                  <a href={photo.licenseUrl} style={creditLink}>{photo.license}</a>
                  .
                </figcaption>
              </figure>
            ))}
            <h3 style={{ color: "#fff", fontSize: "1.25rem", margin: 0 }}>
              <a href={href} target="_blank" rel="sponsored nofollow noopener" aria-label={label} style={{ color: "inherit", textDecoration: "none" }}>
                {card.place}
              </a>
            </h3>
            <p style={{ color: "#cbd5e1", lineHeight: 1.5, margin: 0 }}>{card.line}</p>
            <a href={href} target="_blank" rel="sponsored nofollow noopener" style={buttonStyle}>
              {label}
            </a>
          </article>
        );
      })}
    </div>
  );
}
