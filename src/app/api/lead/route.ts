import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { clientIp, rateLimit } from "@/lib/ratelimit";
import { decodeReport } from "@/lib/share";
import { analyse } from "@/lib/engine";

const Body = z.object({
  email: z.string().email().max(200),
  company: z.string().max(100).optional(),
  role: z.string().max(100).optional(),
  spendBand: z.string().max(40).optional(),
  reportId: z.string().max(4000),
  kind: z.enum(["report", "alerts"]).default("report"),
  website: z.string().optional(), // honeypot: real users leave this empty
});

export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);
  if (!rateLimit(`lead:${ip}`, 5, 10 * 60_000)) {
    return NextResponse.json({ ok: false, message: "Too many attempts. Please try again later." }, { status: 429 });
  }

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, message: "Please enter a valid email." }, { status: 400 });
  const b = parsed.data;
  if (b.website) return NextResponse.json({ ok: true }); // bot: pretend success, store nothing

  const lines = decodeReport(b.reportId);
  if (!lines) return NextResponse.json({ ok: false, message: "Unknown report." }, { status: 400 });
  const report = analyse(lines);

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return NextResponse.json({ ok: false, message: "Saving is not configured yet." }, { status: 503 });

  const insert = await fetch(`${url}/rest/v1/leads`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({
      email: b.email,
      company: b.company ?? null,
      role: b.role ?? null,
      spend_band: b.spendBand ?? null,
      report_id: b.reportId,
      kind: b.kind,
      monthly_savings: Math.round(report.monthlySavings),
    }),
  });
  if (!insert.ok) {
    // Log Supabase's status and error text (never the key) so the cause shows in the server terminal.
    console.error("lead: Supabase insert failed", insert.status, (await insert.text()).slice(0, 300));
    return NextResponse.json({ ok: false, message: "Could not save. Please try again." }, { status: 502 });
  }

  // Email is best-effort: a failed email must not lose the lead.
  const resend = process.env.RESEND_API_KEY;
  if (resend) {
    const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const mail = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resend}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM ?? "onboarding@resend.dev",
        to: b.email,
        subject: b.kind === "alerts" ? "You're on the price-drop list" : "Your LLM cost report",
        html: `<p>Here is your report: <a href="${site}/r/${b.reportId}">${site}/r/${b.reportId}</a></p>`,
      }),
    }).catch(() => null);
    if (!mail || !mail.ok) console.error("lead: Resend failed", mail?.status, mail ? (await mail.text()).slice(0, 300) : "network error");
  }
  return NextResponse.json({ ok: true });
}
