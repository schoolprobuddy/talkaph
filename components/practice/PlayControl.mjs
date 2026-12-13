import { createElement } from "react";

let currentAudio = null;

export function playFile(filename) {
  if (!filename || typeof Audio === "undefined") return;
  if (currentAudio) currentAudio.pause();
  const audio = new Audio(`/${String(filename).replace(/^\//, "")}`);
  currentAudio = audio;
  audio.play().catch(() => {});
}

export const AUDIO_SOON_LABEL = "Audio coming soon";

export function PlayControl({ phrase, size = 48, prominent = false }) {
  const text = phrase?.text || "";
  if (!phrase?.audio) {
    return createElement(
      "span",
      {
        "data-testid": "audio-coming-soon",
        style: {
          display: "inline-block",
          maxWidth: 92,
          fontSize: "0.68rem",
          fontWeight: 700,
          letterSpacing: "0.01em",
          color: "#fde68a",
          background: "#0f172a",
          border: "1px solid #fbbf24",
          borderRadius: 999,
          padding: "4px 8px",
          lineHeight: 1.25,
          textAlign: "center",
        },
      },
      AUDIO_SOON_LABEL,
    );
  }
  const px = Math.max(48, size);
  return createElement(
    "button",
    {
      type: "button",
      "data-testid": "play-audio",
      "aria-label": `Play ${text}`,
      onClick: (event) => {
        event.stopPropagation();
        playFile(phrase.audio);
      },
      style: {
        width: px,
        height: px,
        minWidth: px,
        minHeight: px,
        borderRadius: "50%",
        border: "3px solid #0f172a",
        background: "#fbbf24",
        color: "#0f172a",
        fontSize: prominent ? "1.7rem" : "1.15rem",
        fontWeight: 800,
        display: "inline-grid",
        placeItems: "center",
        cursor: "pointer",
        flexShrink: 0,
        padding: 0,
        lineHeight: 1,
      },
    },
    "▶",
  );
}
