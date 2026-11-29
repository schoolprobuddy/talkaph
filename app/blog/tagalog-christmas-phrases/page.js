import Link from "next/link";
import { FaqBlock, GuidePhrase } from "../../../components/GuidePhrase";
import { RelatedGuides } from "../../../components/RelatedGuides";
import SiteFooter from "../../../components/SiteFooter";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "Tagalog Christmas Phrases: Maligayang Pasko, Noche Buena and Simbang Gabi",
  description:
    "How to say Merry Christmas in Tagalog, plus Noche Buena, Simbang Gabi, Namamasko po and family greetings, with pronunciation and the clips talkaPH already has.",
  path: "/blog/tagalog-christmas-phrases",
  type: "article",
});

const FAQS = [
  {
    q: "How do you say Merry Christmas in Tagalog?",
    a: "Maligayang Pasko. With someone older, say Maligayang Pasko po. For the whole room, Maligayang Pasko sa inyong lahat.",
  },
  {
    q: "What is Noche Buena?",
    a: "Noche Buena is the Christmas Eve feast, late on 24 December, after the family comes home from Mass. It is a meal, not a separate greeting.",
  },
  {
    q: "What is Simbang Gabi?",
    a: "Simbang Gabi is the nine-day run of dawn Masses from 16 to 24 December. Many people also call it Misa de Gallo. The word for church is Simbahan.",
  },
  {
    q: "What does Namamasko po mean?",
    a: "It is what carolers say at the door: a polite way of saying they are out for Christmas and hoping for a small gift, often called aguinaldo.",
  },
  {
    q: "Does talkaPH have audio for Maligayang Pasko?",
    a: "Not yet. The play buttons on this page are only for phrases that already have a clip, such as Magandang gabi po, Salamat po, and Masarap ito. Hear those on the Tagalog phrases page.",
  },
];

const P = { color: "#cbd5e1", fontSize: "1rem", lineHeight: 1.8, margin: "0 0 1.25rem" };
const linkStyle = { color: "#fbbf24", fontWeight: "700" };

function SectionHeading({ icon, children }) {
  return (
    <h2 style={{ color: "#fbbf24", fontSize: "1.4rem", fontWeight: "800", margin: "2.5rem 0 1rem" }}>
      {icon} {children}
    </h2>
  );
}

export default function TagalogChristmasPhrasesPage() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f4c3a 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      color: "#fff",
    }}>
      <nav style={{ padding: "1.5rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <span style={{ fontSize: "1.5rem", fontWeight: "800", color: "#fff" }}>talka<span style={{ color: "#fbbf24" }}>PH</span></span>
        </Link>
        <Link href="/learn" style={{
          background: "#fbbf24", color: "#0f172a", textDecoration: "none",
          borderRadius: "999px", padding: "0.5rem 1.25rem", fontWeight: "700", fontSize: "0.9rem",
        }}>
          Start Learning
        </Link>
      </nav>

      <article style={{ maxWidth: "720px", margin: "0 auto", padding: "1rem 2rem 4rem" }}>
        <p style={{ color: "#64748b", fontSize: "0.85rem", margin: "0 0 0.75rem" }}>
          <Link href="/blog" style={{ color: "#94a3b8", textDecoration: "none" }}>Blog</Link>
          {" › Family"}
        </p>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)", fontWeight: "900", lineHeight: 1.2, margin: "0 0 0.75rem" }}>
          Tagalog Christmas phrases: Maligayang Pasko, Noche Buena and Simbang Gabi
        </h1>
        <p style={{ color: "#64748b", fontSize: "0.9rem", margin: "0 0 2.5rem" }}>
          By Drew, a Filipino in New Zealand · November 2026 · 8 min read
        </p>

        <p style={P}>
          Christmas in the Philippines is a season, not an afternoon. Malls play carols in September. On 16 December the dawn Masses start. On the night of the 24th the family sits down to Noche Buena, and the visiting does not really stop until the New Year. If you are spending that stretch with a Filipino partner&apos;s family, or calling home from overseas, a handful of the right lines will do more than a perfect accent.
        </p>
        <p style={P}>
          This guide is the Tagalog you will actually hear: the greeting, the name of the feast, what carolers say at the gate, and the table talk once the lechon is cut. Play buttons appear only where talkaPH already has a clip of that exact line. Lines with no button are here as text and a pronunciation guide. Hear the matching greetings, food words, and family titles on the free{" "}
          <Link href="/learn/tagalog" style={linkStyle}>Tagalog phrases page</Link>.
        </p>

        <SectionHeading icon="🎄">The greeting</SectionHeading>
        <p style={P}>
          <strong style={{ color: "#fff" }}>Maligayang Pasko</strong> is Merry Christmas. <em>Maligaya</em> is joyful, and <em>Pasko</em> is Christmas, from the Spanish <em>Pascua</em>. You can say it from the first day of the dawn Masses through the New Year visits.
        </p>
        <GuidePhrase tagalog="Maligayang Pasko" pron="mah-lee-GAH-yang PAS-koh" meaning="Merry Christmas" />
        <GuidePhrase tagalog="Maligayang Pasko po" pron="mah-lee-GAH-yang PAS-koh poh" meaning="Merry Christmas (to someone older)" />
        <GuidePhrase tagalog="Maligayang Pasko sa inyong lahat" pron="mah-lee-GAH-yang PAS-koh sah in-YONG lah-HAT" meaning="Merry Christmas to all of you" />
        <GuidePhrase tagalog="Pasko na!" pron="PAS-koh nah" meaning="It's Christmas!" />
        <p style={P}>
          Add <strong style={{ color: "#fff" }}>po</strong> for grandparents, parents, aunts, uncles, and anyone clearly older. <em>Inyo</em> is the plural or respectful &quot;you&quot;, so <em>sa inyong lahat</em> covers a living room full of cousins. A text message can drop the po. A video call with Lola should not.
        </p>
        <p style={P}>
          There is no recording of Maligayang Pasko on the site yet. These evening and morning greetings are the closest clips, and they are exactly the lines you use when you walk in.
        </p>
        <GuidePhrase tagalog="Magandang gabi po" pron="mah-gan-DANG gah-BEE poh" meaning="Good evening (polite)" audio="tl_011_magandang_gabi_po.mp3" />
        <GuidePhrase tagalog="Magandang umaga po" pron="mah-gan-DANG oo-MAH-gah poh" meaning="Good morning (polite)" audio="tl_005_magandang_umaga_po.mp3" />
        <GuidePhrase tagalog="Kumusta po kayo?" pron="koo-MOOS-tah poh KAH-yoh" meaning="How are you? (polite, to a group)" audio="fix_001_kamusta_po_kayo.mp3" />
        <GuidePhrase tagalog="Opo" pron="OH-poh" meaning="Yes (the respectful yes)" audio="fix_003_opo.mp3" />

        <SectionHeading icon="⛪">Simbang Gabi</SectionHeading>
        <p style={P}>
          <strong style={{ color: "#fff" }}>Simbang Gabi</strong> is the nine-day series of Masses from 16 to 24 December. The traditional hour is before dawn, which is why you will also hear the Spanish name <strong style={{ color: "#fff" }}>Misa de Gallo</strong>, the rooster&apos;s Mass. Some parishes now hold an evening Mass for people who cannot come at 4 a.m. Finishing all nine is a point of pride, and a lot of families treat the last one, on Christmas Eve, as the start of Noche Buena.
        </p>
        <GuidePhrase tagalog="Simbang Gabi" pron="sim-BANG GAH-bee" meaning="The nine dawn Masses before Christmas" />
        <GuidePhrase tagalog="Misa de Gallo" pron="MEE-sah deh GAH-yoh" meaning="The same dawn Mass, by its Spanish name" />
        <GuidePhrase tagalog="Simbahan" pron="sim-BAH-han" meaning="Church" audio="fix_040_simbahan.mp3" />
        <p style={P}>
          The clip on Simbahan is the word for church, not the name of the novena. Outside the church you will hear the ordinary polite lines: good morning if it is still dawn, thank you to the aunt who saved you a seat, and &quot;I&apos;m hungry&quot; the moment Mass ends, because breakfast stalls are part of the tradition.
        </p>
        <GuidePhrase tagalog="Salamat po" pron="sah-LAH-mat poh" meaning="Thank you (polite)" audio="tl_013_salamat_po.mp3" />
        <GuidePhrase tagalog="Gutom na ako" pron="GOO-tom nah ah-KOH" meaning="I'm hungry" audio="tl_139_gutom_na_ako.mp3" />

        <SectionHeading icon="🍽️">Noche Buena</SectionHeading>
        <p style={P}>
          <strong style={{ color: "#fff" }}>Noche Buena</strong> is the Christmas Eve feast. People say the name as it is. The food is the point: ham, queso de bola, noodles for a long life, rice, and whatever the family always makes. You will be told to eat. Saying the food is delicious is not small talk. It is how you thank the person who cooked.
        </p>
        <GuidePhrase tagalog="Noche Buena" pron="NO-cheh BWEH-nah" meaning="The Christmas Eve feast" />
        <GuidePhrase tagalog="Tuloy po kayo" pron="TOO-loy poh KAH-yoh" meaning="Please come in (what the host says)" audio="tl_048_tuloy_po_kayo.mp3" />
        <GuidePhrase tagalog="Masarap ito" pron="mah-sah-RAP ee-TOH" meaning="This is delicious" audio="new_tl_custom_masarap_ito.mp3" />
        <GuidePhrase tagalog="Maraming salamat po" pron="mah-RAH-ming sah-LAH-mat poh" meaning="Thank you very much (polite)" audio="tl_015_maraming_salamat_po.mp3" />
        <p style={P}>
          A fuller polite form, <em>Masarap po ito</em>, is what you want with Lola. That exact line does not have a clip yet, so the button above plays <em>Masarap ito</em> only. Do not treat it as the po form. Words you will see on the table, and that do have clips:
        </p>
        <GuidePhrase tagalog="Kanin" pron="KAH-nin" meaning="Cooked rice" audio="new_tl_food_001_kanin.mp3" />
        <GuidePhrase tagalog="Baboy" pron="BAH-boy" meaning="Pork" audio="fix_075_baboy.mp3" />
        <GuidePhrase tagalog="Manok" pron="MAH-nok" meaning="Chicken" audio="fix_074_manok.mp3" />
        <GuidePhrase tagalog="Tubig" pron="TOO-big" meaning="Water" audio="new_tl_food_002_tubig.mp3" />
        <p style={P}>
          Wait until the eldest starts, or until someone says the prayer is finished. A second helping is a compliment. If you are meeting the family for the first time at this table, the{" "}
          <Link href="/packs/meet-the-filipino-family" style={linkStyle}>Meet the Filipino Family pack</Link>
          {" "}is built for that visit, and the{" "}
          <Link href="/free/meeting-the-filipino-family" style={linkStyle}>free 10-phrase sampler</Link>
          {" "}covers the greetings you need at the door.
        </p>

        <SectionHeading icon="⭐">Carolers, parol, and gifts</SectionHeading>
        <p style={P}>
          Children (and sometimes the whole barangay choir) go house to house with a star lantern, the <strong style={{ color: "#fff" }}>parol</strong>, and a short song. At the end they call out <strong style={{ color: "#fff" }}>Namamasko po</strong>. It is not &quot;trick or treat&quot;. It is a Christmas greeting that expects a small gift, coins or sweets, called <strong style={{ color: "#fff" }}>aguinaldo</strong>. Godparents also give aguinaldo to their godchildren. A gift you brought is a <strong style={{ color: "#fff" }}>regalo</strong>, and the nativity scene in the corner is the <strong style={{ color: "#fff" }}>belen</strong>.
        </p>
        <GuidePhrase tagalog="Namamasko po!" pron="nah-mah-MAS-koh poh" meaning="We're caroling (a polite request for a Christmas gift)" />
        <GuidePhrase tagalog="Aguinaldo" pron="ah-ghee-NAL-doh" meaning="A Christmas gift, often cash from elders or godparents" />
        <GuidePhrase tagalog="Parol" pron="pah-ROL" meaning="A star-shaped Christmas lantern" />
        <GuidePhrase tagalog="Belen" pron="BEH-len" meaning="A nativity scene" />
        <GuidePhrase tagalog="Regalo" pron="reh-GAH-loh" meaning="A gift" />
        <p style={P}>
          None of those five have a clip yet. If someone hands you a gift, the thank-you you already heard above is the line to use. Bring something small from home if you are the guest. It does not need to be expensive.
        </p>

        <SectionHeading icon="👨‍👩‍👧">Who you are greeting</SectionHeading>
        <p style={P}>
          Use the title, not the first name, for anyone older. These family words all have clips on the Tagalog page.
        </p>
        <GuidePhrase tagalog="Lola" pron="LOH-lah" meaning="Grandmother" audio="new_tl_fam_lola.mp3" />
        <GuidePhrase tagalog="Lolo" pron="LOH-loh" meaning="Grandfather" audio="new_tl_fam_lolo.mp3" />
        <GuidePhrase tagalog="Nanay" pron="NAH-nai" meaning="Mother" audio="fix_018_ina_nanay.mp3" />
        <GuidePhrase tagalog="Tatay" pron="TAH-tai" meaning="Father" audio="fix_017_ama_tatay.mp3" />
        <GuidePhrase tagalog="Tita" pron="TEE-tah" meaning="Aunt" audio="fix_022_tita.mp3" />
        <GuidePhrase tagalog="Tito" pron="TEE-toh" meaning="Uncle" audio="fix_021_tito.mp3" />
        <p style={P}>
          The Nanay clip says &quot;Ina / Nanay&quot; and the Tatay clip says &quot;Ama / Tatay&quot;, which is how those entries are recorded on the site. When you leave, you do not need a new Christmas goodbye. Take care, and if the moment is right, I love you.
        </p>
        <GuidePhrase tagalog="Ingat po kayo" pron="EE-ngat poh KAH-yoh" meaning="Take care (polite)" audio="tl_025_ingat_po_kayo.mp3" />
        <GuidePhrase tagalog="Mahal kita" pron="mah-HAL kee-TAH" meaning="I love you" audio="tl_141_mahal_kita.mp3" />
        <GuidePhrase tagalog="Paalam po" pron="pah-AH-lam poh" meaning="Goodbye (polite)" audio="fix_002_paalam_po.mp3" />
        <p style={P}>
          Families who live apart often do this whole evening on a video call. The{" "}
          <Link href="/blog/tagalog-phrases-for-ofw-families" style={linkStyle}>OFW family guide</Link>
          {" "}covers &quot;have you eaten?&quot; and &quot;I miss you&quot;, which show up on Christmas calls as much as Maligayang Pasko does. Midnight on the 31st is a different party: see the{" "}
          <Link href="/blog/tagalog-new-year-phrases" style={linkStyle}>Tagalog New Year phrases</Link>.
          If you are in Manila for the holiday rather than at a family table, start with the{" "}
          <Link href="/blog/tagalog-phrases-for-tourists" style={linkStyle}>tourist phrases</Link>.
        </p>

        <FaqBlock faqs={FAQS} />

        <RelatedGuides
          learn={{ href: "/learn/tagalog", label: "Tagalog phrases" }}
          guides={[
            { href: "/blog/tagalog-new-year-phrases", title: "Tagalog New Year phrases" },
            { href: "/blog/tagalog-phrases-for-ofw-families", title: "Tagalog phrases for OFW families" },
            { href: "/blog/tagalog-phrases-for-tourists", title: "Tagalog phrases for tourists" },
          ]}
        />

        <div style={{
          background: "rgba(251,191,36,0.08)",
          border: "1px solid rgba(251,191,36,0.3)",
          borderRadius: "1.25rem",
          padding: "1.75rem",
          marginTop: "2.5rem",
        }}>
          <p style={{ color: "#fff", fontWeight: "800", fontSize: "1.05rem", margin: 0 }}>
            Hear the lines that already have a clip
          </p>
          <p style={{ color: "#94a3b8", fontSize: "0.9rem", margin: "0.5rem 0 1rem" }}>
            Tagalog audio on talkaPH is an AI voice. Cebuano and Ilonggo clips are a native speaker. Christmas lines without a button are text only until someone records them.
          </p>
          <Link href="/learn/tagalog" style={{
            background: "#fbbf24", color: "#0f172a", textDecoration: "none",
            borderRadius: "999px", padding: "0.65rem 1.5rem", fontWeight: "700", fontSize: "0.95rem",
          }}>
            Open the Tagalog page
          </Link>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
