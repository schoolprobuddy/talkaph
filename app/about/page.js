import Link from "next/link";
import SiteFooter from "../../components/SiteFooter";
import { pageMetadata } from "../../lib/seo";
import { BRAND_TAGLINE, SITE_NAME } from "../../lib/site";

export const metadata = pageMetadata({
  title: `About ${SITE_NAME} — ${BRAND_TAGLINE}`,
  absoluteTitle: true,
  description:
    "talkaPH is built by a Filipino living in New Zealand, with family members checking the phrases. Free Tagalog, Cebuano, and Ilonggo, and how the audio is recorded.",
  path: "/about",
});

const card = {
  background: "rgba(255,255,255,0.05)",
  borderRadius: "1.25rem",
  padding: "2rem",
  marginBottom: "1.5rem",
};

const body = { color: "#cbd5e1", lineHeight: 1.8, margin: "0 0 1rem" };
const linkStyle = { color: "#fbbf24", fontWeight: "700" };

export default function AboutPage() {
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
        <Link href="/learn" style={{
          background: "#fbbf24", color: "#0f172a", padding: "0.5rem 1.25rem",
          borderRadius: "999px", fontWeight: "700", textDecoration: "none", fontSize: "0.9rem",
        }}>
          Start Learning
        </Link>
      </nav>

      <section style={{ textAlign: "center", padding: "3rem 2rem 1rem" }}>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: "900", marginBottom: "0.75rem" }}>
          About talkaPH
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "1.1rem", maxWidth: "640px", margin: "0 auto" }}>
          Free phrases in the languages Filipino families actually speak, with a clip you can play before you say the line out loud.
        </p>
      </section>

      <section style={{ maxWidth: "720px", margin: "0 auto", padding: "2rem" }}>
        <div style={card}>
          <h2 style={{ color: "#fbbf24", fontWeight: "800", fontSize: "1.25rem", marginTop: 0 }}>Who is behind it</h2>
          <p style={body}>
            talkaPH is built by a Filipino living in New Zealand, with family members checking the phrases. The site started from a practical gap: most courses teach Tagalog and call the job done. Travel a few hours south of Manila, or marry into a family from Cebu or Iloilo, and the language at the table changes.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            Family members who grew up with these languages listen to the lines and say when a phrase is something they would actually use. That is the check behind the free pages. It is not a linguistics department. If a line is still waiting on that kind of listen, it stays off the free phrase lists. Questions and corrections go to{" "}
            <a href="mailto:hello@talkaph.com" style={linkStyle}>hello@talkaph.com</a>
            {" "}or the{" "}
            <Link href="/contact" style={linkStyle}>contact page</Link>.
          </p>
        </div>

        <div style={card}>
          <h2 style={{ color: "#fbbf24", fontWeight: "800", fontSize: "1.25rem", marginTop: 0 }}>Why these three languages</h2>
          <p style={body}>
            The Philippines has well over a hundred languages. talkaPH teaches three that cover the trips and the family visits people write in about.
          </p>
          <ul style={{ ...body, paddingLeft: "1.2rem" }}>
            <li>
              <Link href="/learn/tagalog" style={linkStyle}>Tagalog</Link>
              {" "}is the basis of Filipino, the national language. You will be understood in Manila and, as a second language, in much of the country. It uses <em>po</em> and <em>opo</em> to mark respect.
            </li>
            <li>
              <Link href="/learn/cebuano" style={linkStyle}>Cebuano</Link>
              {" "}(Bisaya) is the first language across Cebu, Bohol, and much of Mindanao. Politeness is mostly tone and small words such as <em>palihug</em>, not <em>po</em>.
            </li>
            <li>
              <Link href="/learn/ilonggo" style={linkStyle}>Ilonggo</Link>
              {" "}(Hiligaynon) is what you hear in Iloilo, Bacolod, and the rest of Western Visayas. It is related to Cebuano and it is not the same language.
            </li>
          </ul>
          <p style={{ ...body, marginBottom: 0 }}>
            The guides start from a situation rather than a grammar chart:{" "}
            <Link href="/blog/tagalog-phrases-for-tourists" style={linkStyle}>a first trip</Link>,{" "}
            <Link href="/blog/tagalog-phrases-for-ofw-families" style={linkStyle}>a family call</Link>,{" "}
            <Link href="/blog/cebuano-phrases-for-cebu-trip" style={linkStyle}>Cebu</Link>,{" "}
            <Link href="/blog/ilonggo-phrases-iloilo-bacolod" style={linkStyle}>Iloilo and Bacolod</Link>,{" "}
            <Link href="/blog/tagalog-christmas-phrases" style={linkStyle}>Christmas</Link>, and{" "}
            <Link href="/blog/tagalog-new-year-phrases" style={linkStyle}>New Year</Link>.
          </p>
        </div>

        <div style={card}>
          <h2 style={{ color: "#fbbf24", fontWeight: "800", fontSize: "1.25rem", marginTop: 0 }}>How the audio works</h2>
          <p style={body}>
            Every published phrase on the learn pages has a play button, and the button only plays a file that matches that line. talkaPH does not attach a nearby clip to a different sentence.
          </p>
          <p style={body}>
            Cebuano and Ilonggo clips are recorded by a native speaker. Tagalog clips are an AI voice (ElevenLabs), so a Tagalog line can still be heard even where a native session was not recorded. Those Tagalog clips are not native audio, and the pages that offer a download say so in the same words.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            Hearing the line matters because stress changes a word, and because <em>po</em> is easy to skip when you are nervous. Play it twice, say it once, then use it. The phrase pages stay free. No account is required to listen.
          </p>
        </div>

        <div style={card}>
          <h2 style={{ color: "#fbbf24", fontWeight: "800", fontSize: "1.25rem", marginTop: 0 }}>How a phrase gets onto the site</h2>
          <p style={body}>
            A line is added to a free page when the wording is one the family would say and a matching clip exists. Suggestions from the{" "}
            <Link href="/contribute" style={linkStyle}>contribute form</Link>
            {" "}are read before anything is published. A correction to a phrase that is already live is welcome. So is a regional variant, as long as it is labelled as one.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            The paid{" "}
            <Link href="/packs/meet-the-filipino-family" style={linkStyle}>Meet the Filipino Family</Link>
            {" "}pack repeats phrases already on the site and adds lines for a first visit to a partner&apos;s home. Lines that are not on the free pages yet are not described here as finished. The{" "}
            <Link href="/free/meeting-the-filipino-family" style={linkStyle}>10-phrase sampler</Link>
            {" "}is the short version of that visit, in all three languages, and it is free.
          </p>
        </div>

        <div style={{ ...card, textAlign: "center" }}>
          <h2 style={{ color: "#fbbf24", fontWeight: "800", fontSize: "1.25rem", marginTop: 0 }}>Start with one language</h2>
          <p style={{ ...body, marginBottom: "1.25rem" }}>
            Pick the language the family actually speaks at home. If you are not sure, ask. Tagalog is the safe second choice, not a replacement for the other two.
          </p>
          <Link href="/learn" style={{
            background: "#fbbf24", color: "#0f172a", padding: "0.8rem 1.6rem",
            borderRadius: "999px", fontWeight: "800", textDecoration: "none",
          }}>
            Choose a language
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
