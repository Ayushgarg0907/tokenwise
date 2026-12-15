export const usd = (n: number): string =>
  n >= 100 ? `$${Math.round(n).toLocaleString("en-US")}` : `$${n.toFixed(2)}`;

export const pct = (n: number): string => `${Math.round(n * 100)}%`;
