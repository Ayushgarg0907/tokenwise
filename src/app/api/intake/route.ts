import { NextRequest, NextResponse } from "next/server";
import { INTAKE_SYSTEM } from "@/lib/intakePrompt";
import { MAX_INTAKE_CHARS, extractJson, normalizeIntake } from "@/lib/intake";
import { clientIp, rateLimit, reserveSpend } from "@/lib/ratelimit";

export const maxDuration = 20;

/** Worst-case cost of one call (about 1.5k input + 1.2k output tokens on a small model) rounded up. */
const RESERVE_PER_CALL_USD = 0.01;
const TIMEOUT_MS = 12_000;

const fallback = (message: string, status = 200) => NextResponse.json({ ok: false, message }, { status });

export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);
  if (!rateLimit(`intake:${ip}`, 5, 60_000)) {
    return fallback("Too many requests. Please wait a minute or use the manual form.", 429);
  }

  let text = "";
  try {
    const body = (await req.json()) as { text?: unknown };
    text = typeof body.text === "string" ? body.text.trim() : "";
  } catch {
    return fallback("Invalid request.", 400);
  }
  if (!text) return fallback("Describe your workload first.", 400);
  if (text.length > MAX_INTAKE_CHARS) {
    return fallback(`Please keep the description under ${MAX_INTAKE_CHARS} characters, or use the manual form.`, 400);
  }

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return fallback("AI intake is turned off right now. Please fill in the form manually.");

  const cap = Number(process.env.DAILY_LLM_CAP_USD ?? "2");
  if (!reserveSpend(RESERVE_PER_CALL_USD, cap)) {
    return fallback("AI intake has reached its daily limit. Please fill in the form manually.");
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: process.env.INTAKE_MODEL ?? "claude-haiku-4-5",
        max_tokens: 1200,
        temperature: 0,
        system: INTAKE_SYSTEM,
        messages: [{ role: "user", content: `<workload_description>\n${text}\n</workload_description>` }],
      }),
      signal: controller.signal,
    });
    if (!res.ok) return fallback("The AI service is unavailable. Please fill in the form manually.");
    const data = (await res.json()) as { content?: { type: string; text?: string }[] };
    const reply = data.content?.find((c) => c.type === "text")?.text ?? "";
    const result = normalizeIntake(extractJson(reply));
    return NextResponse.json(result);
  } catch {
    return fallback("The AI took too long or returned something unusable. Please fill in the form manually.");
  } finally {
    clearTimeout(timer);
  }
}
