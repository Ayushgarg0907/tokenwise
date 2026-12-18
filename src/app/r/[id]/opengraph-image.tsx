import { ImageResponse } from "next/og";
import { analyse } from "@/lib/engine";
import { usd } from "@/lib/format";
import { decodeReport } from "@/lib/share";

export const alt = "LLM cost savings report";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image({ params }: { params: { id: string } }) {
  const lines = decodeReport(params.id);
  const r = lines ? analyse(lines) : null;
  const headline = !r ? "Cut your LLM bill" : r.verdict === "low" ? "Already efficient" : usd(r.annualSavings);
  const sub = !r
    ? "Free LLM cost optimizer"
    : r.verdict === "low"
      ? "No big savings found. Honest numbers."
      : `per year in potential LLM savings (${usd(r.current)}/mo → ${usd(r.optimised)}/mo)`;
  // Long headlines (e.g. "Already efficient") must fit on one line.
  const headlineSize = headline.length > 10 ? 96 : 150;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0b1020", color: "#eef1fb" }}>
        <div style={{ display: "flex", fontSize: 36, color: "#aab3d4" }}>Tokenwise</div>
        <div style={{ display: "flex", fontSize: headlineSize, fontWeight: 800, color: "#5eead4", marginTop: 20, whiteSpace: "nowrap" }}>{headline}</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 10 }}>{sub}</div>
        <div style={{ display: "flex", fontSize: 28, color: "#aab3d4", marginTop: 50 }}>What could you save? Check your own stack, free.</div>
      </div>
    ),
    size,
  );
}
