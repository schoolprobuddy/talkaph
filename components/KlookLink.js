import { AFFILIATE_DISCLOSURE } from "../lib/klook.mjs";

const linkStyle = { color: "#fbbf24", fontWeight: "700" };

export function KlookLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="sponsored nofollow noopener" style={linkStyle}>
      {children}
    </a>
  );
}

export function AffiliateDisclosure() {
  return (
    <p style={{ color: "#64748b", fontSize: "0.85rem", lineHeight: 1.6, margin: "0.35rem 0 0" }}>
      {AFFILIATE_DISCLOSURE}
    </p>
  );
}
