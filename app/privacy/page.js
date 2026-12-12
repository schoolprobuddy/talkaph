import Link from "next/link";
import SiteFooter from "../../components/SiteFooter";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How talkaPH handles analytics, Google AdSense, affiliate links, and the email you send through the contact, waitlist, and download forms.",
  path: "/privacy",
});

const sections = [
  {
    title: "1. Who this covers",
    body: "talkaPH (talkaph.com) is a free phrase site for Tagalog, Cebuano, and Ilonggo, plus a waitlist and a contact form. You can listen to every free phrase without an account and without giving your name. This page says what happens when you do get in touch, and what third parties may set when you browse.",
  },
  {
    title: "2. What you can send us",
    body: "The contact form asks for your email and a message, and optionally your name. The contribute form asks for a language, a phrase or a note, and optionally your name. The waitlist for Meet the Filipino Family, and the free 10-phrase download, ask for an email and optionally a name. We store that text so we can reply, review a suggested phrase, tell the waitlist when the pack is on sale, or know who asked for the download. We do not ask for a password.",
  },
  {
    title: "3. Where form submissions are stored",
    body: "Form submissions are stored in a Cloudflare D1 database attached to the site, together with the time and a hash of the IP address. The hash is used only to limit how many submissions one address can send in an hour. We do not sell the list. To ask for a copy or a deletion, email hello@talkaph.com from the same address you used on the form.",
  },
  {
    title: "4. Cookies and analytics",
    body: "Pages load Google Analytics (measurement ID G-MYMFYS2P5Z). Google may set cookies and receive pages visited, a general location, browser type, and how long a visit lasted. You can refuse analytics cookies in your browser. The phrase pages themselves do not set an account cookie.",
  },
  {
    title: "5. Google AdSense",
    body: "We use Google AdSense to show ads. The AdSense client on these pages is ca-pub-6818717676578570, and ads.txt names the same publisher. Google may use cookies and web beacons to choose ads from your visits here and on other sites. You can turn off personalised ads at adssettings.google.com. Ads are not a condition of using the phrase pages.",
  },
  {
    title: "6. Affiliate links",
    body: "Some guides may link to travel sites we have joined as an affiliate, including Klook, GetYourGuide, and Booking.com. If you book through one of those links we may earn a small commission at no extra cost to you. The price you pay is set by that site, not by talkaPH. Those companies have their own privacy policies, and a click leaves talkaph.com. An affiliate relationship is not a recommendation of every tour they sell.",
  },
  {
    title: "7. Email we send",
    body: "If you join the waitlist or request the free download, we use that email to send the file or the launch note you asked for. If you write through the contact form, we use it to reply. You can ask us to stop by emailing hello@talkaph.com.",
  },
  {
    title: "8. Children",
    body: "The phrase pages are written for a general audience. The forms are not aimed at children under 13, and we do not knowingly keep a child's email. If you believe a child has sent one, email hello@talkaph.com and we will delete it.",
  },
  {
    title: "9. Changes",
    body: "When this policy changes, the date at the top of the page changes with it. The previous version is replaced on this URL.",
  },
];

export default function PrivacyPage() {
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

      <section style={{ maxWidth: "720px", margin: "0 auto", padding: "3rem 2rem" }}>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: "900", marginBottom: "0.5rem" }}>
          Privacy Policy
        </h1>
        <p style={{ color: "#64748b", fontSize: "0.9rem", marginBottom: "2.5rem" }}>
          Last updated: November 2026
        </p>
        {sections.map(({ title, body }) => (
          <div key={title} style={{ marginBottom: "1.75rem" }}>
            <h2 style={{ color: "#fbbf24", fontWeight: "700", fontSize: "1.05rem", marginBottom: "0.45rem" }}>{title}</h2>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "0.98rem", margin: 0 }}>{body}</p>
          </div>
        ))}
        <div style={{ marginBottom: "1.75rem" }}>
          <h2 style={{ color: "#fbbf24", fontWeight: "700", fontSize: "1.05rem", marginBottom: "0.45rem" }}>10. Contact</h2>
          <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "0.98rem", margin: 0 }}>
            Email <a href="mailto:hello@talkaph.com" style={{ color: "#fbbf24" }}>hello@talkaph.com</a>
            {" "}or use the <Link href="/contact" style={{ color: "#fbbf24" }}>contact form</Link>.
          </p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
