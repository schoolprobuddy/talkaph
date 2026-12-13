"use client";

import { useState } from "react";
import Link from "next/link";
import { Honeypot, postForm } from "../../components/EmailForm";
import SiteFooter from "../../components/SiteFooter";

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

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await postForm({ kind: "contact", name, email, message, hp_field: hp });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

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
        <Link href="/learn" style={{ color: "#94a3b8", textDecoration: "none", fontSize: "0.9rem" }}>All languages</Link>
      </nav>

      <section style={{ maxWidth: "640px", margin: "0 auto", padding: "1rem 1.5rem 4rem" }}>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: "900", marginBottom: "0.75rem" }}>Contact</h1>
        <p style={{ color: "#94a3b8", lineHeight: 1.7, marginTop: 0 }}>
          Write to <a href="mailto:hello@talkaph.com" style={{ color: "#fbbf24", fontWeight: "700" }}>hello@talkaph.com</a>
          {" "}or use the form. Phrase corrections, a missing clip, and questions about the family pack all come to the same place. For a suggested word you would like added to a page, the{" "}
          <Link href="/contribute" style={{ color: "#fbbf24", fontWeight: "700" }}>contribute form</Link>
          {" "}is the better fit.
        </p>

        {status === "success" ? (
          <div style={{
            background: "rgba(134,239,172,0.1)",
            border: "1px solid rgba(134,239,172,0.3)",
            borderRadius: "1.25rem",
            padding: "2rem",
          }}>
            <h2 style={{ color: "#86efac", marginTop: 0 }}>Message received</h2>
            <p style={{ color: "#cbd5e1", lineHeight: 1.7 }}>
              Thanks. We read every note. If you asked for a reply, it will come from hello@talkaph.com.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} data-form-endpoint="/api/forms" style={{ position: "relative", background: "rgba(255,255,255,0.05)", borderRadius: "1.25rem", padding: "1.5rem" }}>
            <Honeypot value={hp} onChange={setHp} />
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle} htmlFor="contact-name">Name <span style={{ color: "#475569", fontWeight: "400" }}>(optional)</span></label>
              <input id="contact-name" value={name} onChange={(event) => setName(event.target.value)} style={inputStyle} autoComplete="name" />
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle} htmlFor="contact-email">Email *</label>
              <input id="contact-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} style={inputStyle} autoComplete="email" />
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle} htmlFor="contact-message">Message *</label>
              <textarea id="contact-message" required minLength={5} rows={6} value={message} onChange={(event) => setMessage(event.target.value)} style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }} />
            </div>
            {status === "error" && <p style={{ color: "#fca5a5" }}>{error}</p>}
            <button type="submit" disabled={status === "loading"} style={{
              width: "100%",
              padding: "0.9rem",
              background: "#fbbf24",
              border: "none",
              borderRadius: "999px",
              color: "#0f172a",
              fontWeight: "800",
              fontSize: "1rem",
              cursor: status === "loading" ? "not-allowed" : "pointer",
            }}>
              {status === "loading" ? "Sending…" : "Send"}
            </button>
          </form>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
