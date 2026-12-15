const hits = new Map<string, number[]>();

/** Sliding-window limiter, in memory (per server instance). Returns true if allowed. */
export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

let spendDay = "";
let spent = 0;

/** Reserve `usd` against today's hard cap. Returns false (and reserves nothing) once the cap is reached. */
export function reserveSpend(usd: number, capUsd: number, now = new Date()): boolean {
  const day = now.toISOString().slice(0, 10);
  if (day !== spendDay) {
    spendDay = day;
    spent = 0;
  }
  if (spent + usd > capUsd) return false;
  spent += usd;
  return true;
}

export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
}
