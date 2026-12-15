"use client";

import { useState } from "react";

const BANDS = ["< $500", "$500 – $2k", "$2k – $10k", "$10k – $50k", "$50k+"];

export default function LeadForm({ reportId, mode }: { reportId: string; mode: "report" | "alerts" }) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [band, setBand] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company: company || undefined, role: role || undefined, spendBand: band || undefined, reportId, kind: mode, website }),
      });
      const data = (await res.json()) as { ok: boolean; message?: string };
      if (data.ok) setState("done");
      else {
        setError(data.message ?? "Something went wrong.");
        setState("idle");
      }
    } catch {
      setError("Network error. Please try again.");
      setState("idle");
    }
  }

  if (state === "done") {
    return <p className="ok" role="status">{mode === "alerts" ? "Done. We'll email you when prices drop for your stack." : "Saved. Check your inbox for the link to this report."}</p>;
  }

  return (
    <form onSubmit={submit} className="card" aria-label={mode === "alerts" ? "Price drop alerts" : "Save this report"}>
      <h2 style={{ marginTop: 0 }}>{mode === "alerts" ? "Tell me when prices drop for my stack" : "Email me this report"}</h2>
      <div className="grid">
        <div>
          <label htmlFor="lead-email">Email</label>
          <input id="lead-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="lead-company">Company (optional)</label>
          <input id="lead-company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
        </div>
        <div>
          <label htmlFor="lead-role">Role (optional)</label>
          <input id="lead-role" value={role} onChange={(e) => setRole(e.target.value)} />
        </div>
        <div>
          <label htmlFor="lead-band">Monthly LLM spend (optional)</label>
          <select id="lead-band" value={band} onChange={(e) => setBand(e.target.value)}>
            <option value="">Prefer not to say</option>
            {BANDS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
      </div>
      {/* Honeypot: hidden from people, bots fill it in. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="lead-website">Website</label>
        <input id="lead-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Your email and company are never shown on the public report link.</p>
      <button type="submit" disabled={state === "busy"}>{state === "busy" ? "Saving…" : mode === "alerts" ? "Notify me" : "Send me the report"}</button>
      {error && <p className="msg" role="alert">{error}</p>}
    </form>
  );
}
