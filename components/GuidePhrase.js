import { PlayClip } from "./PlayClip";

export function GuidePhrase({ tagalog, pron, meaning, audio }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.05)",
      border: "1px solid #3b82f630",
      borderRadius: "1rem",
      padding: "1rem 1.25rem",
      margin: "1rem 0",
    }}>
      <p style={{ color: "#3b82f6", fontSize: "1.15rem", fontWeight: "800", margin: 0 }}>
        {tagalog}
        {audio ? <PlayClip src={audio} /> : null}
      </p>
      <p style={{ color: "#94a3b8", fontSize: "0.9rem", margin: "0.25rem 0 0" }}>
        {pron} — {meaning}
      </p>
    </div>
  );
}

export function FaqBlock({ faqs }) {
  const json = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
      <h2 style={{ color: "#fbbf24", fontSize: "1.4rem", fontWeight: "800", margin: "2.5rem 0 1rem" }}>
        Questions people ask
      </h2>
      {faqs.map((faq) => (
        <div key={faq.q} style={{ marginBottom: "1.25rem" }}>
          <h3 style={{ color: "#fff", fontSize: "1.05rem", fontWeight: "800", margin: "0 0 0.35rem" }}>{faq.q}</h3>
          <p style={{ color: "#cbd5e1", fontSize: "1rem", lineHeight: 1.7, margin: 0 }}>{faq.a}</p>
        </div>
      ))}
    </section>
  );
}
