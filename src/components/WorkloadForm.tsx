"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DEFAULT_MODEL_ID, MODELS, findModel } from "@/lib/pricing";
import { encodeReport } from "@/lib/share";
import {
  QUALITY,
  QUALITY_LABELS,
  TASKS,
  TASK_LABELS,
  WorkloadSchema,
  type IntakeLine,
  type Line,
} from "@/lib/types";

const STORAGE_KEY = "tokenwise.workload.v1";
const MAX_CHARS = 1500;

const blank = (): IntakeLine => ({
  label: "Chat assistant",
  modelId: DEFAULT_MODEL_ID,
  requestsPerMonth: 40000,
  inputTokens: 2000,
  outputTokens: 400,
  task: "chat",
  quality: "good_enough",
  prefixShare: 0.5,
  batchShare: 0,
  inferred: [],
});

export default function WorkloadForm() {
  const router = useRouter();
  const [lines, setLines] = useState<IntakeLine[]>([blank()]);
  const [ready, setReady] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  // Restore saved form state after mount (avoids a server/client hydration mismatch).
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { lines?: IntakeLine[]; text?: string };
        if (Array.isArray(parsed.lines) && parsed.lines.length > 0) {
          // Saved forms may hold model ids from older price lists: swap them for the default.
          setLines(parsed.lines.map((l) => (findModel(l.modelId) ? l : { ...l, modelId: DEFAULT_MODEL_ID })));
        }
        if (typeof parsed.text === "string") setText(parsed.text);
      }
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ lines, text }));
    } catch {
      /* storage full or blocked */
    }
  }, [lines, text, ready]);

  const update = (i: number, patch: Partial<IntakeLine>, field: string) =>
    setLines((ls) =>
      ls.map((l, idx) =>
        idx === i ? { ...l, ...patch, inferred: l.inferred.filter((f) => f !== field) } : l,
      ),
    );

  const num = (v: string) => (v === "" ? 0 : Number(v));

  async function extract() {
    setErr("");
    setMsg("");
    setBusy(true);
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = (await res.json()) as { ok: boolean; message?: string; lines?: IntakeLine[] };
      if (data.ok && data.lines) {
        setLines(data.lines);
        setMsg("Review the values below. Fields marked “inferred” are guesses: please check them.");
      } else {
        setMsg(data.message ?? "AI intake failed. Please use the manual form below.");
      }
    } catch {
      setMsg("Could not reach AI intake. Please use the manual form below.");
    } finally {
      setBusy(false);
    }
  }

  function calculate() {
    setErr("");
    const clean: Line[] = lines.map(({ inferred: _inferred, ...rest }) => rest);
    const parsed = WorkloadSchema.safeParse({ lines: clean });
    if (!parsed.success) {
      setErr("Some values look invalid. Check that numbers are not negative and percentages are 0–100.");
      return;
    }
    router.push(`/r/${encodeReport(parsed.data.lines)}`);
  }

  const inf = (l: IntakeLine, f: string) =>
    l.inferred.includes(f) ? <span className="badge">inferred</span> : null;

  return (
    <div>
      <section className="card" aria-labelledby="intake-h">
        <h2 id="intake-h" style={{ marginTop: 0 }}>Describe your workload (optional)</h2>
        <label htmlFor="intake">In your own words</label>
        <textarea
          id="intake"
          rows={4}
          maxLength={MAX_CHARS}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets."
        />
        <div className="row" style={{ marginTop: 10 }}>
          <button type="button" onClick={extract} disabled={busy || text.trim().length === 0}>
            {busy ? "Reading…" : "Fill the form for me"}
          </button>
          <span aria-live="polite" className="msg">{msg}</span>
        </div>
      </section>

      {lines.map((l, i) => (
        <section className="card" key={i} aria-label={`Workload line ${i + 1}`}>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <strong>Line {i + 1}</strong>
            {lines.length > 1 && (
              <button type="button" className="ghost" onClick={() => setLines((ls) => ls.filter((_, k) => k !== i))}>
                Remove
              </button>
            )}
          </div>
          <div className="grid" style={{ marginTop: 10 }}>
            <div>
              <label htmlFor={`label-${i}`}>Name (shown on the public report)</label>
              <input id={`label-${i}`} maxLength={40} value={l.label} onChange={(e) => update(i, { label: e.target.value }, "label")} />
            </div>
            <div>
              <label htmlFor={`model-${i}`}>Current model{inf(l, "modelId")}</label>
              <select id={`model-${i}`} value={l.modelId} onChange={(e) => update(i, { modelId: e.target.value }, "modelId")}>
                {MODELS.map((m) => (
                  <option key={m.id} value={m.id}>{m.provider}: {m.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`req-${i}`}>Requests per month{inf(l, "requestsPerMonth")}</label>
              <input id={`req-${i}`} type="number" min={0} value={l.requestsPerMonth} onChange={(e) => update(i, { requestsPerMonth: Math.round(num(e.target.value)) }, "requestsPerMonth")} />
            </div>
            <div>
              <label htmlFor={`in-${i}`}>Avg input tokens{inf(l, "inputTokens")}</label>
              <input id={`in-${i}`} type="number" min={0} value={l.inputTokens} onChange={(e) => update(i, { inputTokens: num(e.target.value) }, "inputTokens")} />
            </div>
            <div>
              <label htmlFor={`out-${i}`}>Avg output tokens{inf(l, "outputTokens")}</label>
              <input id={`out-${i}`} type="number" min={0} value={l.outputTokens} onChange={(e) => update(i, { outputTokens: num(e.target.value) }, "outputTokens")} />
            </div>
            <div>
              <label htmlFor={`task-${i}`}>Task type{inf(l, "task")}</label>
              <select id={`task-${i}`} value={l.task} onChange={(e) => update(i, { task: e.target.value as Line["task"] }, "task")}>
                {TASKS.map((t) => <option key={t} value={t}>{TASK_LABELS[t]}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor={`q-${i}`}>Quality requirement{inf(l, "quality")}</label>
              <select id={`q-${i}`} value={l.quality} onChange={(e) => update(i, { quality: e.target.value as Line["quality"] }, "quality")}>
                {QUALITY.map((q) => <option key={q} value={q}>{QUALITY_LABELS[q]}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor={`pre-${i}`}>% of input that is a repeated prefix{inf(l, "prefixShare")}</label>
              <input id={`pre-${i}`} type="number" min={0} max={100} value={Math.round(l.prefixShare * 100)} onChange={(e) => update(i, { prefixShare: Math.min(1, Math.max(0, num(e.target.value) / 100)) }, "prefixShare")} />
            </div>
            <div>
              <label htmlFor={`bat-${i}`}>% of requests that can wait 24h{inf(l, "batchShare")}</label>
              <input id={`bat-${i}`} type="number" min={0} max={100} value={Math.round(l.batchShare * 100)} onChange={(e) => update(i, { batchShare: Math.min(1, Math.max(0, num(e.target.value) / 100)) }, "batchShare")} />
            </div>
          </div>
        </section>
      ))}

      <div className="row">
        {lines.length < 8 && (
          <button type="button" className="ghost" onClick={() => setLines((ls) => [...ls, { ...blank(), label: `Workload ${ls.length + 1}` }])}>
            + Add another workload
          </button>
        )}
        <button type="button" onClick={calculate}>Show my savings</button>
      </div>
      {err && <p className="msg" role="alert">{err}</p>}
    </div>
  );
}
