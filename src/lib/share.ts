import { LineSchema, WorkloadSchema, type Line } from "./types";
import { findModel } from "./pricing";

function b64enc(s: string): string {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function b64dec(s: string): string {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

/** The report id is the (compact) workload itself: no DB needed, no email/company inside. */
export function encodeReport(lines: Line[]): string {
  return b64enc(
    JSON.stringify(
      lines.map((l) => [l.label, l.modelId, l.requestsPerMonth, l.inputTokens, l.outputTokens, l.task, l.quality, l.prefixShare, l.batchShare]),
    ),
  );
}

export function decodeReport(id: string): Line[] | null {
  try {
    if (!id || id.length > 4000) return null;
    const rows = JSON.parse(b64dec(id)) as unknown[][];
    if (!Array.isArray(rows)) return null;
    const lines = rows.map((r) => ({
      label: r[0],
      modelId: r[1],
      requestsPerMonth: r[2],
      inputTokens: r[3],
      outputTokens: r[4],
      task: r[5],
      quality: r[6],
      prefixShare: r[7],
      batchShare: r[8],
    }));
    const parsed = WorkloadSchema.safeParse({ lines });
    if (!parsed.success) return null;
    if (parsed.data.lines.some((l) => !findModel(l.modelId))) return null;
    return parsed.data.lines.map((l) => LineSchema.parse(l));
  } catch {
    return null;
  }
}
