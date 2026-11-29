"use client";

export function PlayClip({ src }) {
  if (!src) return null;
  return (
    <button
      type="button"
      aria-label="Play audio"
      onClick={() => {
        const audio = new Audio(src.startsWith("/") ? src : `/${src}`);
        audio.play();
      }}
      style={{
        background: "rgba(251,191,36,0.15)",
        border: "1px solid rgba(251,191,36,0.3)",
        borderRadius: "999px",
        padding: "0.1rem 0.55rem",
        marginLeft: "0.55rem",
        cursor: "pointer",
        color: "#fbbf24",
        fontSize: "0.75rem",
        fontWeight: "700",
        verticalAlign: "middle",
      }}
    >
      🔊
    </button>
  );
}
