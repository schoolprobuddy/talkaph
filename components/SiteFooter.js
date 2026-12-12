import Link from "next/link";

const linkStyle = { color: "#94a3b8", textDecoration: "none", fontSize: "0.9rem" };

export default function SiteFooter() {
  return (
    <footer style={{ textAlign: "center", padding: "2rem 1rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <nav style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "1.5rem", marginBottom: "1rem" }}>
        <Link href="/" style={linkStyle}>Home</Link>
        <Link href="/learn" style={linkStyle}>Learn</Link>
        <Link href="/blog" style={linkStyle}>Blog</Link>
        <Link href="/about" style={linkStyle}>About</Link>
        <Link href="/contact" style={linkStyle}>Contact</Link>
        <Link href="/privacy" style={linkStyle}>Privacy</Link>
        <a href="https://www.facebook.com/profile.php?id=61591506690001" target="_blank" rel="noopener noreferrer" style={linkStyle}>Facebook</a>
      </nav>
      <p style={{ color: "#475569", fontSize: "0.8rem", margin: 0 }}>© 2026 talkaPH - Learn Filipino languages</p>
    </footer>
  );
}
