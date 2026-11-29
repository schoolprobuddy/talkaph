import Link from "next/link";
import { FaqBlock, GuidePhrase } from "../../../components/GuidePhrase";
import { RelatedGuides } from "../../../components/RelatedGuides";
import SiteFooter from "../../../components/SiteFooter";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "Tagalog New Year Phrases: Manigong Bagong Taon and Media Noche",
  description:
    "How to say Happy New Year in Tagalog. Manigong Bagong Taon, Media Noche, and the phrases families use at midnight, with pronunciation and existing audio.",
  path: "/blog/tagalog-new-year-phrases",
  type: "article",
});

const FAQS = [
  {
    q: "How do you say Happy New Year in Tagalog?",
    a: "Manigong Bagong Taon is the usual greeting. It wishes someone a prosperous new year. Maligayang Bagong Taon, a joyful new year, is also widely used.",
  },
  {
    q: "What is the difference between Manigong and Maligayang Bagong Taon?",
    a: "Manigong comes from manigo, prosperous. Maligayang comes from maligaya, joyful, the same word as in Maligayang Pasko. Both are natural. Manigong Bagong Taon is the one you will see on cards and hear first at midnight.",
  },
  {
    q: "What is Media Noche?",
    a: "Media Noche is the meal at midnight on New Year's Eve, after the countdown. Like Noche Buena on Christmas Eve, the name is Spanish and Filipinos say it as it is.",
  },
  {
    q: "When do Filipinos celebrate the New Year?",
    a: "The gathering is on the evening of 31 December. Families eat together, count down, and make noise at midnight. Visits to elders often continue on 1 January, which is a public holiday.",
  },
  {
    q: "Which New Year lines have audio on talkaPH?",
    a: "Manigong Bagong Taon does not have a clip yet. The countdown numbers, Anong oras na, Magandang gabi po, Ingat po kayo, and Mahal kita do. The buttons on this page play only those existing clips.",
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

export default function TagalogNewYearPhrasesPage() {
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
          Tagalog New Year phrases: Manigong Bagong Taon and Media Noche
        </h1>
        <p style={{ color: "#64748b", fontSize: "0.9rem", margin: "0 0 2.5rem" }}>
          By Drew, a Filipino in New Zealand · November 2026 · 7 min read
        </p>

        <p style={P}>
          New Year&apos;s Eve in a Filipino house is loud on purpose. There is a long table, a countdown, and a round of greetings the moment the clock hits twelve. If you learned{" "}
          <Link href="/blog/tagalog-christmas-phrases" style={linkStyle}>Maligayang Pasko</Link>
          {" "}a week earlier, this is the other greeting the same relatives are waiting to hear.
        </p>
        <p style={P}>
          The phrases below are ordinary spoken Tagalog. A play button means the exact line already has a clip on talkaPH. The New Year greetings themselves do not, yet. Practise the numbers and the evening greetings out loud on the{" "}
          <Link href="/learn/tagalog" style={linkStyle}>Tagalog phrases page</Link>,
          then put Manigong Bagong Taon on top.
        </p>

        <SectionHeading icon="🎆">The greeting</SectionHeading>
        <p style={P}>
          <strong style={{ color: "#fff" }}>Manigong Bagong Taon</strong> is the standard Happy New Year. <em>Manigo</em> is to prosper, so the line wishes someone a prosperous year, not only a happy one. <strong style={{ color: "#fff" }}>Maligayang Bagong Taon</strong> uses the same <em>maligaya</em> as Merry Christmas, and people understand it immediately. If you only memorise one, memorise Manigong Bagong Taon. Add po for elders.
        </p>
        <GuidePhrase tagalog="Manigong Bagong Taon" pron="mah-NEE-gong BAH-gong tah-ON" meaning="Happy New Year (a prosperous new year)" />
        <GuidePhrase tagalog="Manigong Bagong Taon po" pron="mah-NEE-gong BAH-gong tah-ON poh" meaning="Happy New Year (to someone older)" />
        <GuidePhrase tagalog="Maligayang Bagong Taon" pron="mah-lee-GAH-yang BAH-gong tah-ON" meaning="A joyful new year" />
        <GuidePhrase tagalog="Masaganang Bagong Taon" pron="mah-sah-GAH-nang BAH-gong tah-ON" meaning="An abundant new year" />
        <GuidePhrase tagalog="Bagong taon na!" pron="BAH-gong tah-ON nah" meaning="It's the new year!" />
        <p style={P}>
          <em>Sana</em> opens a wish. This one is worth learning as a toast, even without a clip:
        </p>
        <GuidePhrase tagalog="Sana maging masagana ang bagong taon ninyo" pron="SAH-nah mah-GING mah-sah-GAH-nah ang BAH-gong tah-ON NIN-yoh" meaning="May your new year be abundant" />
        <p style={P}>
          Around the greeting you still need ordinary courtesy. Good evening before midnight, take care when people start driving home, and I love you if that is the relationship.
        </p>
        <GuidePhrase tagalog="Magandang gabi po" pron="mah-gan-DANG gah-BEE poh" meaning="Good evening (polite)" audio="tl_011_magandang_gabi_po.mp3" />
        <GuidePhrase tagalog="Kumusta po kayo?" pron="koo-MOOS-tah poh KAH-yoh" meaning="How are you? (polite)" audio="fix_001_kamusta_po_kayo.mp3" />
        <GuidePhrase tagalog="Ingat po kayo" pron="EE-ngat poh KAH-yoh" meaning="Take care (polite)" audio="tl_025_ingat_po_kayo.mp3" />
        <GuidePhrase tagalog="Mahal kita" pron="mah-HAL kee-TAH" meaning="I love you" audio="tl_141_mahal_kita.mp3" />

        <SectionHeading icon="🕛">The countdown</SectionHeading>
        <p style={P}>
          Someone will ask the time every ten minutes after eleven. Then the room counts. Tagalog numbers from ten down to one already have clips, so this is the part you can hear before the party.
        </p>
        <GuidePhrase tagalog="Anong oras na?" pron="ah-NONG OH-ras nah" meaning="What time is it?" audio="new_tl_custom_anong_oras_na.mp3" />
        <GuidePhrase tagalog="Sampu" pron="sam-POO" meaning="Ten" audio="fix_016_sampu.mp3" />
        <GuidePhrase tagalog="Siyam" pron="see-YAM" meaning="Nine" audio="fix_015_siyam.mp3" />
        <GuidePhrase tagalog="Walo" pron="WAH-loh" meaning="Eight" audio="fix_014_walo.mp3" />
        <GuidePhrase tagalog="Pito" pron="PEE-toh" meaning="Seven" audio="fix_013_pito.mp3" />
        <GuidePhrase tagalog="Anim" pron="AH-nim" meaning="Six" audio="fix_012_anim.mp3" />
        <GuidePhrase tagalog="Lima" pron="LEE-mah" meaning="Five" audio="fix_011_lima.mp3" />
        <GuidePhrase tagalog="Apat" pron="AH-pat" meaning="Four" audio="fix_010_apat.mp3" />
        <GuidePhrase tagalog="Tatlo" pron="tat-LOH" meaning="Three" audio="fix_009_tatlo.mp3" />
        <GuidePhrase tagalog="Dalawa" pron="dah-lah-WAH" meaning="Two" audio="fix_008_dalawa.mp3" />
        <GuidePhrase tagalog="Isa" pron="ee-SAH" meaning="One" audio="fix_007_isa.mp3" />
        <p style={P}>
          At zero, say Manigong Bagong Taon. Noise is part of it. <strong style={{ color: "#fff" }}>Paputok</strong> means firecracker. A lot of families still light them, and hospitals spend 1 January treating burns and hand injuries. You can enjoy the countdown without holding one. If children are in the room, staying back from the street is the useful thing a guest can do.
        </p>
        <GuidePhrase tagalog="Paputok" pron="pah-POO-tok" meaning="Firecracker" />
        <GuidePhrase tagalog="Tara na" pron="TAH-rah nah" meaning="Let's go" audio="new_tl_custom_tara_na.mp3" />

        <SectionHeading icon="🍇">Media Noche</SectionHeading>
        <p style={P}>
          <strong style={{ color: "#fff" }}>Media Noche</strong> is the midnight meal. The table is full of round fruit, often twelve kinds, because round shapes are a wish for the year to roll in coins rather than corners. Noodles are for a long life. You do not have to explain the symbolism to eat. You do have to say the food is good.
        </p>
        <GuidePhrase tagalog="Media Noche" pron="MEH-dee-yah NO-cheh" meaning="The midnight meal on New Year's Eve" />
        <GuidePhrase tagalog="Masarap ito" pron="mah-sah-RAP ee-TOH" meaning="This is delicious" audio="new_tl_custom_masarap_ito.mp3" />
        <GuidePhrase tagalog="Kanin" pron="KAH-nin" meaning="Cooked rice" audio="new_tl_food_001_kanin.mp3" />
        <GuidePhrase tagalog="Kape" pron="KAH-peh" meaning="Coffee" audio="new_tl_food_009_kape.mp3" />
        <GuidePhrase tagalog="Salamat po" pron="sah-LAH-mat poh" meaning="Thank you (polite)" audio="tl_013_salamat_po.mp3" />
        <p style={P}>
          Christmas Eve&apos;s feast has its own name and its own guide:{" "}
          <Link href="/blog/tagalog-christmas-phrases" style={linkStyle}>Noche Buena and Simbang Gabi</Link>.
          The food words overlap. The greeting does not. If the call is with family overseas rather than a table you are sitting at, pair this page with the{" "}
          <Link href="/blog/tagalog-phrases-for-ofw-families" style={linkStyle}>OFW family phrases</Link>.
        </p>

        <SectionHeading icon="🚪">Leaving, and coming back</SectionHeading>
        <p style={P}>
          New Year visits spill into 1 January. People drop in on elders, do mano, and leave with leftovers. These goodbye lines already have clips.
        </p>
        <GuidePhrase tagalog="Magkita tayo ulit" pron="mag-KEE-tah TAH-yoh OO-lit" meaning="See you again" audio="new_tl_custom_magkita_tayo_ulit.mp3" />
        <GuidePhrase tagalog="Balik ka ulit" pron="BAH-lik kah OO-lit" meaning="Come back again" audio="new_tl_custom_balik_ka_ulit.mp3" />
        <GuidePhrase tagalog="Paalam po" pron="pah-AH-lam poh" meaning="Goodbye (polite)" audio="fix_002_paalam_po.mp3" />
        <p style={P}>
          A first visit to the family, whether it lands on New Year or not, is a bigger set of phrases than one greeting. The{" "}
          <Link href="/free/meeting-the-filipino-family" style={linkStyle}>free 10-phrase sampler</Link>
          {" "}and the{" "}
          <Link href="/packs/meet-the-filipino-family" style={linkStyle}>Meet the Filipino Family pack</Link>
          {" "}are written for that doorway. Travellers who are in the country for the holiday and not at a family table can start with the{" "}
          <Link href="/blog/tagalog-phrases-for-tourists" style={linkStyle}>tourist phrases</Link>.
        </p>

        <FaqBlock faqs={FAQS} />

        <RelatedGuides
          learn={{ href: "/learn/tagalog", label: "Tagalog phrases" }}
          guides={[
            { href: "/blog/tagalog-christmas-phrases", title: "Tagalog Christmas phrases" },
            { href: "/blog/tagalog-phrases-for-ofw-families", title: "Tagalog phrases for OFW families" },
            { href: "/blog/tagalog-phrases-for-tourists", title: "Tagalog phrases for tourists" },
          ]}
        />
      </article>
      <SiteFooter />
    </main>
  );
}
