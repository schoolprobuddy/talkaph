export default function Tarsi({ message, size = 88 }) {
  const wide = Boolean(message);
  return (
    <div className={wide ? "tarsi-pop" : undefined} style={{ display: "flex", alignItems: "center", gap: 12, margin: "8px 0 14px" }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        role="img"
        aria-label="Tarsi, a cartoon Philippine tarsier"
        style={{ flexShrink: 0 }}
      >
        <ellipse cx="40" cy="68" rx="16" ry="6" fill="#0f172a" opacity="0.35" />
        <path d="M18 46c-10 8-14 18-8 22 6 4 14-2 16-10" fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="18" cy="28" rx="8" ry="12" fill="#1e3a5f" transform="rotate(-18 18 28)" />
        <ellipse cx="62" cy="28" rx="8" ry="12" fill="#1e3a5f" transform="rotate(18 62 28)" />
        <ellipse cx="18" cy="28" rx="4" ry="7" fill="#0f4c3a" transform="rotate(-18 18 28)" />
        <ellipse cx="62" cy="28" rx="4" ry="7" fill="#0f4c3a" transform="rotate(18 62 28)" />
        <circle cx="40" cy="36" r="22" fill="#1e3a5f" />
        <ellipse cx="40" cy="58" rx="14" ry="12" fill="#0f4c3a" />
        <circle cx="28" cy="34" r="10" fill="#f8fafc" />
        <circle cx="52" cy="34" r="10" fill="#f8fafc" />
        <circle cx="28" cy="34" r="6.5" fill="#fbbf24" />
        <circle cx="52" cy="34" r="6.5" fill="#fbbf24" />
        <circle cx="28" cy="34" r="3.2" fill="#0f172a" />
        <circle cx="52" cy="34" r="3.2" fill="#0f172a" />
        <circle cx="29.4" cy="32.6" r="1.1" fill="#fff" />
        <circle cx="53.4" cy="32.6" r="1.1" fill="#fff" />
        <ellipse cx="40" cy="44" rx="3" ry="2" fill="#fbbf24" />
        <path d="M36 48c2.4 2 5.6 2 8 0" fill="none" stroke="#fde68a" strokeWidth="1.4" strokeLinecap="round" />
        <ellipse cx="30" cy="64" rx="4" ry="3" fill="#fbbf24" />
        <ellipse cx="50" cy="64" rx="4" ry="3" fill="#fbbf24" />
      </svg>
      {message ? (
        <p style={{
          margin: 0,
          background: "#fbbf24",
          color: "#0f172a",
          borderRadius: 16,
          padding: "10px 12px",
          fontWeight: 800,
          lineHeight: 1.35,
          fontSize: "0.95rem",
        }}>
          {message}
        </p>
      ) : null}
    </div>
  );
}
