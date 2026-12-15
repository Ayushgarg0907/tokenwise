import { LEVER_LABELS, LEVER_ORDER, type Lever } from "@/lib/engine";
import { usd } from "@/lib/format";

/** Horizontal bar chart of monthly savings per lever. Pure SVG, no chart library. */
export default function LeverChart({ levers }: { levers: Record<Lever, number> }) {
  const max = Math.max(...LEVER_ORDER.map((k) => levers[k]), 0.01);
  const rowH = 38;
  const labelW = 150;
  const barMax = 420;
  const summary = LEVER_ORDER.map((k) => `${LEVER_LABELS[k]} ${usd(levers[k])}`).join(", ");
  return (
    <svg viewBox={`0 0 ${labelW + barMax + 90} ${rowH * LEVER_ORDER.length}`} role="img" aria-label={`Monthly savings by lever: ${summary}`} style={{ width: "100%", height: "auto" }}>
      {LEVER_ORDER.map((k, i) => {
        const w = Math.max(2, (levers[k] / max) * barMax);
        const y = i * rowH;
        return (
          <g key={k}>
            <text x={0} y={y + 24} fill="#aab3d4" fontSize="14">{LEVER_LABELS[k]}</text>
            <rect x={labelW} y={y + 8} width={w} height={22} rx={5} fill="#5eead4" />
            <text x={labelW + w + 8} y={y + 24} fill="#eef1fb" fontSize="14">{usd(levers[k])}</text>
          </g>
        );
      })}
    </svg>
  );
}
