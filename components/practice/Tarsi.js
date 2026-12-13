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
        <ellipse cx="40" cy="70" rx="12" ry="4" fill="#0f172a" opacity="0.35" />
        <path d="M22 50c-8 10-10 18-4 20 5 2 10-4 12-12" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="22" cy="22" rx="5" ry="6" fill="#1e3a5f" />
        <ellipse cx="58" cy="22" rx="5" ry="6" fill="#1e3a5f" />
        <ellipse cx="22" cy="22" rx="2.4" ry="3.2" fill="#0f4c3a" />
        <ellipse cx="58" cy="22" rx="2.4" ry="3.2" fill="#0f4c3a" />
        <ellipse cx="40" cy="36" rx="16" ry="18" fill="#1e3a5f" />
        <ellipse cx="40" cy="58" rx="10" ry="11" fill="#0f4c3a" />
        <circle cx="32" cy="34" r="8.5" fill="#f8fafc" />
        <circle cx="48" cy="34" r="8.5" fill="#f8fafc" />
        <circle cx="32" cy="34" r="5.6" fill="#fbbf24" />
        <circle cx="48" cy="34" r="5.6" fill="#fbbf24" />
        <circle cx="32" cy="34" r="2.8" fill="#0f172a" />
        <circle cx="48" cy="34" r="2.8" fill="#0f172a" />
        <circle cx="33.2" cy="32.8" r="1" fill="#fff" />
        <circle cx="49.2" cy="32.8" r="1" fill="#fff" />
        <ellipse cx="40" cy="44" rx="2.2" ry="1.6" fill="#fbbf24" />
        <path d="M37 47.5c1.8 1.6 4.2 1.6 6 0" fill="none" stroke="#fde68a" strokeWidth="1.3" strokeLinecap="round" />
        <g stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M28 62l-6 8" />
          <path d="M30 63l-2 10" />
          <path d="M33 63l2 10" />
          <path d="M47 63l-2 10" />
          <path d="M50 63l2 10" />
          <path d="M52 62l6 8" />
        </g>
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
