import Link from "next/link";
import { EmailForm } from "../../../components/EmailForm";
import { GuidePhrase } from "../../../components/GuidePhrase";
import SiteFooter from "../../../components/SiteFooter";
import { pageMetadata } from "../../../lib/seo";
import { PACK1_GUMROAD_LABEL, PACK1_GUMROAD_URL, gumroadCta } from "../../../lib/products.mjs";

export const metadata = pageMetadata({
  title: "Meet the Filipino Family — Phrase Pack",
  description:
    "55 phrases in Tagalog, Cebuano, and Ilonggo for a first visit to your partner's family. Audio where talkaPH already has a clip. US$14.99, launch week US$11.99 with code WAITLIST.",
  path: "/packs/meet-the-filipino-family",
});

const linkStyle = { color: "#fbbf24", fontWeight: "700" };
const P = { color: "#cbd5e1", lineHeight: 1.75, margin: "0 0 1rem" };

const INSIDE = [
  "A short welcome on which language to use: Tagalog nationwide, Cebuano across the Visayas and Mindanao, Ilonggo in Iloilo, Bacolod, and Western Visayas.",
  "Arriving and greeting: good morning, afternoon, and evening, a polite how are you, mano po, nice to meet you, please come in, thank you, and yes or no.",
  "Introducing yourself: your name, whose partner you are, where you are from, and how to say you are still learning.",
  "The family: Lola, Lolo, Tita, Tito, parents, older siblings, cousin, and child, with a simple family tree.",
  "Gifts and pasalubong: this is for you, I hope you like it, and you're welcome.",
  "At the table: let's eat, delicious, who cooked this, more rice, water, I'm full, and thank you for the food.",
  "Small talk: the house, a compliment elders like, just a moment, and excuse me when you pass in front of someone.",
  "Saying goodbye: I'm leaving, thank you for having me, take care, see you again.",
  "Cultural notes for mano po, po and opo, titles instead of first names, shoes, food, and pasalubong.",
  "Four printed role-play scenes: at the door, meeting Lola, dinner, and saying goodbye.",
  "A one-page card of the same 10 phrases as the free sampler, so you can see the longer pack beside the short one.",
];

export default function PackPage() {
  const cta = gumroadCta(PACK1_GUMROAD_URL);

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

      <article style={{ maxWidth: "760px", margin: "0 auto", padding: "1rem 1.5rem 4rem" }}>
        <p style={{ color: "#64748b", marginTop: 0 }}>
          <Link href="/blog/tagalog-phrases-for-ofw-families" style={{ color: "#94a3b8" }}>Family phrases</Link>
          {" · "}
          <Link href="/free/meeting-the-filipino-family" style={{ color: "#94a3b8" }}>Free 10-phrase sampler</Link>
        </p>
        <h1 style={{ fontSize: "clamp(1.9rem, 4vw, 2.7rem)", fontWeight: "900", lineHeight: 1.15, marginBottom: "0.75rem" }}>
          Meet the Filipino Family
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "1.05rem", lineHeight: 1.7 }}>
          55 phrases in Tagalog, Cebuano, and Ilonggo for the first visit to your partner&apos;s home. A PDF, audio where a clip already exists, cultural notes, and four short role-plays.
        </p>
        <p style={{ color: "#fbbf24", fontWeight: "800", fontSize: "1.35rem", marginBottom: "0.25rem" }}>
          US$14.99
        </p>
        <p style={{ color: "#cbd5e1", marginTop: 0 }}>
          Launch week is US$11.99 with code <strong style={{ color: "#fff" }}>WAITLIST</strong>. There is no checkout on this page.
        </p>

        <h2 style={{ color: "#fbbf24", fontSize: "1.3rem" }}>What&apos;s inside</h2>
        <ol style={{ color: "#cbd5e1", lineHeight: 1.7, paddingLeft: "1.2rem" }}>
          {INSIDE.map((item) => <li key={item} style={{ marginBottom: "0.45rem" }}>{item}</li>)}
        </ol>
        <p style={P}>
          Audio included where available. Cebuano and Ilonggo recorded by a native speaker; Tagalog uses an AI voice. The pack has 85 clips: 27 Tagalog, 32 Cebuano, and 26 Ilonggo, out of 55 phrases in each language. The rest is text until those lines are recorded. Nothing here is sold as a full native-audio course in all three languages.
        </p>

        <h2 style={{ color: "#fbbf24", fontSize: "1.3rem" }}>A few lines you can hear now</h2>
        <p style={P}>
          These are already on the free pages, so the button plays the same file. More of the pack is in the download, not on this page.
        </p>
        <GuidePhrase tagalog="Magandang umaga po" pron="Tagalog" meaning="Good morning (to elders)" audio="tl_005_magandang_umaga_po.mp3" />
        <GuidePhrase tagalog="Kumusta po kayo?" pron="Tagalog" meaning="How are you? (polite)" audio="fix_001_kamusta_po_kayo.mp3" />
        <GuidePhrase tagalog="Masaya po akong makilala kayo" pron="Tagalog" meaning="Nice to meet you" audio="tl_040_masaya_po_akong_makilala_kayo.mp3" />
        <GuidePhrase tagalog="Opo" pron="Tagalog" meaning="Yes (respectful)" audio="fix_003_opo.mp3" />
        <GuidePhrase tagalog="Oo / Huo" pron="Ilonggo" meaning="Yes. The clip says Oo." audio="fix_064_oo.mp3" />
        <GuidePhrase tagalog="Lola" pron="Tagalog" meaning="Grandmother" audio="new_tl_fam_lola.mp3" />
        <GuidePhrase tagalog="Maayong buntag" pron="Cebuano" meaning="Good morning" audio="fix_061_maayong_buntag.mp3" />
        <GuidePhrase tagalog="Salamat kaayo" pron="Cebuano" meaning="Thank you very much" audio="cb_m036_salamat_kaayo.mp3" />
        <GuidePhrase tagalog="Lami ni" pron="Cebuano" meaning="This is delicious" audio="new_cb_custom_lami_ni.mp3" />
        <GuidePhrase tagalog="Maayong aga sa inyo" pron="Ilonggo" meaning="Good morning (to a group)" audio="fix_079_maayong_aga_sa_inyo.mp3" />
        <GuidePhrase tagalog="Salamat gid" pron="Ilonggo" meaning="Thank you very much" audio="new_il_gr_salamat_gid.mp3" />
        <GuidePhrase tagalog="Namit ni" pron="Ilonggo" meaning="This is delicious" audio="new_il_custom_namit_ni.mp3" />
        <GuidePhrase tagalog="Halong kamo" pron="Ilonggo" meaning="Take care, all of you. Say it when you're leaving a group, like heading home after a family visit." />
        <p style={P}>
          Practise the rest of the free set on{" "}
          <Link href="/learn/tagalog" style={linkStyle}>Tagalog</Link>,{" "}
          <Link href="/learn/cebuano" style={linkStyle}>Cebuano</Link>, and{" "}
          <Link href="/learn/ilonggo" style={linkStyle}>Ilonggo</Link>.
          The{" "}
          <Link href="/blog/tagalog-phrases-for-ofw-families" style={linkStyle}>OFW family guide</Link>
          {" "}and the{" "}
          <Link href="/blog/tagalog-christmas-phrases" style={linkStyle}>Christmas phrases</Link>
          {" "}use the same greetings.
        </p>

        <h2 style={{ color: "#fbbf24", fontSize: "1.3rem" }}>Cultural notes included</h2>
        <ul style={{ color: "#cbd5e1", lineHeight: 1.7 }}>
          <li>Mano po: an elder&apos;s right hand, the back of it lightly to your forehead, when you arrive and when you leave.</li>
          <li>In Tagalog, po on the sentence and opo for yes. Cebuano and Ilonggo show respect with titles and with plural &quot;you&quot; (mo, kamo), though many speakers use po as well.</li>
          <li>Call elders Lola, Lolo, Tita, Tito. Ask your partner what each person likes to be called.</li>
          <li>Shoes come off at the door unless you are told otherwise. You will be asked if you have eaten. Try the food. A second helping is a compliment.</li>
          <li>Bring pasalubong: something small from home. Gifts are often opened later, not in front of you. Say goodbye to every elder before you go.</li>
        </ul>

        <section id="buy" style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(251,191,36,0.35)",
          borderRadius: "1.25rem",
          padding: "1.5rem",
          marginTop: "2rem",
        }}>
          {cta.mode === "gumroad" ? (
            <>
              <p style={{ color: "#cbd5e1", marginTop: 0 }}>
                The pack is sold on Gumroad. The launch price is for the first week.
              </p>
              <a href={cta.href} target="_blank" rel="noopener noreferrer" style={{
                display: "inline-block",
                background: "#fbbf24",
                color: "#0f172a",
                textDecoration: "none",
                borderRadius: "999px",
                padding: "0.85rem 1.25rem",
                fontWeight: "800",
              }}>
                {PACK1_GUMROAD_LABEL}
              </a>
            </>
          ) : (
            <>
              <h2 style={{ color: "#fff", fontSize: "1.2rem", marginTop: 0 }}>Join the waitlist</h2>
              <p style={{ color: "#94a3b8" }}>
                The Gumroad link is not up yet. Leave your email and you will get the launch note. Launch week is US$11.99 with code WAITLIST, then the price is US$14.99.
              </p>
              <EmailForm kind="waitlist" buttonLabel="Join the waitlist" />
            </>
          )}
          <p style={{ color: "#94a3b8", marginBottom: 0, marginTop: "1rem" }}>
            Want a shorter start? The{" "}
            <Link href="/free/meeting-the-filipino-family" style={linkStyle}>free 10-phrase sampler</Link>
            {" "}is the quick-reference card from this pack.
          </p>
        </section>
      </article>
      <SiteFooter />
    </main>
  );
}
