"use client";

import { useState } from "react";

export async function postForm(body) {
  const res = await fetch("/api/forms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok || data.ok === false) {
    const message = typeof data.error === "string" ? data.error : "";
    throw new Error(message || "Something went wrong. Please try again.");
  }
  return data;
}

export function Honeypot({ value, onChange }) {
  return (
    <div style={{ position: "absolute", left: "-10000px", width: "1px", height: "1px", overflow: "hidden" }} aria-hidden="true">
      <label>
        Company
        <input
          type="text"
          name="hp_field"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "0.75rem 1rem",
  marginTop: "0.4rem",
  borderRadius: "0.75rem",
  border: "1px solid rgba(255,255,255,0.12)",
  background: "rgba(255,255,255,0.06)",
  color: "#fff",
  fontSize: "0.95rem",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
};

const labelStyle = {
  display: "block",
  fontSize: "0.85rem",
  fontWeight: "700",
  color: "#94a3b8",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
};

function builtinSuccess(kind) {
  if (kind === "download") {
    return (
      <div>
        <p style={{ color: "#86efac", fontWeight: "800", marginTop: 0 }}>Here are your files.</p>
        <p style={{ margin: "0 0 0.4rem" }}>
          <a href="/downloads/10-phrases-meeting-the-filipino-family.pdf" style={{ color: "#fbbf24", fontWeight: "700" }}>Download the PDF</a>
        </p>
        <p style={{ margin: 0 }}>
          <a href="/downloads/10-phrases-meeting-the-filipino-family-audio.zip" style={{ color: "#fbbf24", fontWeight: "700" }}>Download the audio zip</a>
        </p>
        <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
          Cebuano and Ilonggo clips: recorded by a native speaker. Tagalog clips: AI voice (ElevenLabs).
        </p>
      </div>
    );
  }
  if (kind === "waitlist") {
    return (
      <p style={{ color: "#86efac", fontWeight: "700", margin: 0 }}>
        You&apos;re on the list. We&apos;ll write from hello@talkaph.com when a new pack is ready.
      </p>
    );
  }
  return <p style={{ color: "#86efac", fontWeight: "700", margin: 0 }}>Thanks. We have your note.</p>;
}

export function EmailForm({ kind, buttonLabel, success }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await postForm({ kind, email, name, hp_field: hp });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") return success || builtinSuccess(kind);

  return (
    <form onSubmit={onSubmit} data-form-endpoint="/api/forms" style={{ position: "relative" }}>
      <Honeypot value={hp} onChange={setHp} />
      <div style={{ marginBottom: "1rem" }}>
        <label style={labelStyle} htmlFor={`${kind}-name`}>Name <span style={{ color: "#475569", fontWeight: "400" }}>(optional)</span></label>
        <input id={`${kind}-name`} type="text" value={name} onChange={(event) => setName(event.target.value)} style={inputStyle} autoComplete="name" />
      </div>
      <div style={{ marginBottom: "1rem" }}>
        <label style={labelStyle} htmlFor={`${kind}-email`}>Email *</label>
        <input id={`${kind}-email`} type="email" required value={email} onChange={(event) => setEmail(event.target.value)} style={inputStyle} autoComplete="email" />
      </div>
      {status === "error" && (
        <p style={{ color: "#fca5a5", fontSize: "0.9rem", margin: "0 0 0.75rem" }}>{error}</p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        style={{
          width: "100%",
          padding: "0.9rem",
          background: status === "loading" ? "rgba(251,191,36,0.5)" : "#fbbf24",
          border: "none",
          borderRadius: "999px",
          color: "#0f172a",
          fontWeight: "800",
          fontSize: "1rem",
          cursor: status === "loading" ? "not-allowed" : "pointer",
        }}
      >
        {status === "loading" ? "Sending…" : buttonLabel}
      </button>
    </form>
  );
}
