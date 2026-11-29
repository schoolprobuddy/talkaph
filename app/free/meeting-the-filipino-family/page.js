import Link from "next/link";
import { EmailForm } from "../../../components/EmailForm";
import SiteFooter from "../../../components/SiteFooter";
import { pageMetadata } from "../../../lib/seo";
import { SAMPLER_GUMROAD_URL, gumroadCta } from "../../../lib/products.mjs";

export const metadata = pageMetadata({
  title: "10 Phrases for Meeting the Filipino Family",
  description:
    "A free one-page set of 10 phrases in Tagalog, Cebuano, and Ilonggo for meeting your partner's family, plus the audio clips talkaPH already has.",
  path: "/free/meeting-the-filipino-family",
});

const PHRASES = [
  ["Good morning (to elders)", "Magandang umaga po", "Maayong buntag", "Maayong aga sa inyo", "Say it as you walk in. Add po in Tagalog for anyone older."],
  ["How are you? (polite, to a group)", "Kumusta po kayo?", "Kumusta man mo?", "Kamusta kamo?", "The polite plural you covers the whole room."],
  ["No (respectful)", "Hindi po", "Dili", "Indi", "In Tagalog, Hindi po is the gentle no. Use it with anyone older."],
  ["Nice to meet you", "Masaya po akong makilala kayo", "Nalipay ko nga nakaila nimo", "Nalipay ako nga nakilala ta ka", "Smile. A slight nod is enough."],
  ["Thank you very much", "Maraming salamat po", "Salamat kaayo", "Salamat gid", "For the food, the welcome, and the gifts."],
  ["Yes (respectful)", "Opo", "Oo", "Oo / Huo", "Opo is the respectful Tagalog yes. Ilonggo is also Huo. The clip says Oo."],
  ["Lola, Lolo, Tita, Tito", "Lola, Lolo, Tita, Tito", "Lola, Lolo, Tita, Tito", "Lola, Lolo, Tita, Tito", "Call elders by title, not by first name alone."],
  ["I'm hungry", "Gutom na ako", "Gigutom na ko", "Ginagutom na ako", "Useful at the table. In Tagalog, add po for elders: Gutom na po ako."],
  ["Take care", "Ingat po kayo", "Pag-amping", "Halong kamo", "Take care, all of you. Say it when you're leaving a group, like heading home after a family visit."],
  ["See you again", "Magkita po tayo ulit", "Magkita ta pag-usab", "Kitaay ta liwat", "Tagalog has no clip yet for Magkita po tayo ulit. Cebuano and Ilonggo do."],
];

const linkStyle = { color: "#fbbf24", fontWeight: "700" };

export default function FreeSamplerPage() {
  const sampler = gumroadCta(SAMPLER_GUMROAD_URL);

  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f4c3a 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      color: "#fff",
    }}>
      <nav style={{ padding: "1.5rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <span style={{ fontSize: "1.5rem", fontWeight: "800" }}>talka<span style={{ color: "#fbbf24" }}>PH</span></span>
        </Link>
        <Link href="/learn" style={{ color: "#94a3b8", textDecoration: "none", fontSize: "0.9rem" }}>All languages</Link>
      </nav>

      <article style={{ maxWidth: "800px", margin: "0 auto", padding: "1rem 1.5rem 4rem" }}>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: "900", lineHeight: 1.2 }}>
          10 phrases for meeting the Filipino family
        </h1>
        <p style={{ color: "#cbd5e1", lineHeight: 1.7 }}>
          In Tagalog, Cebuano (Bisaya), and Ilonggo (Hiligaynon). Learn the column for your partner&apos;s family&apos;s region. The longer{" "}
          <Link href="/packs/meet-the-filipino-family" style={linkStyle}>Meet the Filipino Family pack</Link>
          {" "}has 55 phrases in each language. These ten are the card at the back of it.
        </p>
        <p style={{ color: "#94a3b8", lineHeight: 1.7 }}>
          The audio zip has 37 clips. Ilonggo &quot;Halong kamo&quot; and Tagalog &quot;Magkita po tayo ulit&quot; are text only. Cebuano and Ilonggo audio is a native speaker. Tagalog audio is an AI voice (ElevenLabs), and the Tagalog spelling on this page is Kumusta. Hear the same clips on the{" "}
          <Link href="/learn/tagalog" style={linkStyle}>Tagalog</Link>,{" "}
          <Link href="/learn/cebuano" style={linkStyle}>Cebuano</Link>, and{" "}
          <Link href="/learn/ilonggo" style={linkStyle}>Ilonggo</Link>
          {" "}pages, and read the{" "}
          <Link href="/blog/tagalog-phrases-for-ofw-families" style={linkStyle}>family guide</Link>
          {" "}if the visit is a video call.
        </p>

        <div style={{ overflowX: "auto", margin: "1.5rem 0" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem" }}>
            <thead>
              <tr style={{ color: "#94a3b8", textAlign: "left" }}>
                <th style={{ padding: "0.5rem" }}>English</th>
                <th style={{ padding: "0.5rem" }}>Tagalog</th>
                <th style={{ padding: "0.5rem" }}>Cebuano</th>
                <th style={{ padding: "0.5rem" }}>Ilonggo</th>
              </tr>
            </thead>
            <tbody>
              {PHRASES.map(([english, tagalog, cebuano, ilonggo, tip]) => (
                <tr key={english} style={{ borderTop: "1px solid rgba(255,255,255,0.08)", verticalAlign: "top" }}>
                  <th scope="row" style={{ padding: "0.7rem 0.5rem", textAlign: "left", fontWeight: "700" }}>
                    {english}
                    <div style={{ color: "#94a3b8", fontWeight: "500", marginTop: "0.25rem" }}>{tip}</div>
                  </th>
                  <td style={{ padding: "0.7rem 0.5rem", color: "#e2e8f0" }}>{tagalog}</td>
                  <td style={{ padding: "0.7rem 0.5rem", color: "#e2e8f0" }}>{cebuano}</td>
                  <td style={{ padding: "0.7rem 0.5rem", color: "#e2e8f0" }}>{ilonggo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={{ color: "#cbd5e1", lineHeight: 1.7 }}>
          Quick tips from the PDF: use po and opo with anyone older, in Tagalog. Accept the food, and take a second helping if you can. Bring pasalubong, a small treat from home.
        </p>

        <section style={{
          background: "rgba(255,255,255,0.05)",
          borderRadius: "1.25rem",
          padding: "1.5rem",
          marginTop: "1rem",
        }}>
          {sampler.mode === "gumroad" ? (
            <>
              <h2 style={{ marginTop: 0, fontSize: "1.2rem" }}>Get the sampler</h2>
              <p style={{ color: "#94a3b8" }}>
                The PDF and audio are on Gumroad as a free download.
              </p>
              <a href={sampler.href} target="_blank" rel="noopener noreferrer" style={{
                display: "inline-block",
                background: "#fbbf24",
                color: "#0f172a",
                textDecoration: "none",
                fontWeight: "800",
                borderRadius: "999px",
                padding: "0.8rem 1.2rem",
              }}>
                Get the free sampler on Gumroad
              </a>
            </>
          ) : (
            <>
              <h2 style={{ marginTop: 0, fontSize: "1.2rem" }}>Email me the PDF and audio</h2>
              <p style={{ color: "#94a3b8" }}>
                Leave an email and the download links appear on this page. We use the address for this file and for the occasional note about the paid pack. Details are on the{" "}
                <Link href="/privacy" style={linkStyle}>privacy page</Link>.
              </p>
              <EmailForm kind="download" buttonLabel="Send me the 10 phrases" />
            </>
          )}
        </section>
      </article>
      <SiteFooter />
    </main>
  );
}
