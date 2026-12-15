import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Tokenwise: cut your LLM API bill",
  description: "Describe your LLM workload and see which cheaper models and pricing levers could shrink your bill.",
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <main id="main">{children}</main>
        <footer className="foot">
          Prices are list prices from public pricing pages. Estimates only. Built as a free tool by Meterline (fictional).
        </footer>
      </body>
    </html>
  );
}
