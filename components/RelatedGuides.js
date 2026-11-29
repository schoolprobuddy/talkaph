import Link from "next/link";

const linkStyle = { color: "#fbbf24", fontWeight: "700" };

export function RelatedGuides({ learn, guides }) {
  return (
    <nav aria-label="Related guides" style={{ marginTop: "2rem" }}>
      <h2 style={{ color: "#fbbf24", fontSize: "1.2rem", fontWeight: "800", margin: "0 0 0.75rem" }}>
        Keep going
      </h2>
      <p style={{ color: "#cbd5e1", lineHeight: 1.7, margin: "0 0 0.75rem" }}>
        Hear the phrases on the{" "}
        <Link href={learn.href} style={linkStyle}>{learn.label}</Link>.
      </p>
      <ul style={{ margin: 0, paddingLeft: "1.2rem", color: "#cbd5e1", lineHeight: 1.8 }}>
        {guides.map((guide) => (
          <li key={guide.href}>
            <Link href={guide.href} style={linkStyle}>{guide.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function GuidesStrip({ title = "Guides that use these phrases", guides }) {
  return (
    <section style={{ maxWidth: "900px", margin: "0 auto", padding: "0 2rem 2.5rem" }}>
      <h2 style={{ color: "#fbbf24", fontSize: "1.15rem", fontWeight: "800", margin: "0 0 0.85rem" }}>
        {title}
      </h2>
      <ul style={{ margin: 0, paddingLeft: "1.2rem", color: "#cbd5e1", lineHeight: 1.8 }}>
        {guides.map((guide) => (
          <li key={guide.href}>
            <Link href={guide.href} style={{ color: "#fbbf24", fontWeight: "700" }}>{guide.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
