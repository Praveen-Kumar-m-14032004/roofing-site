import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ridgeline Roofing & Fitting | Roof Repair, Replacement & Installation",
  description:
    "Ridgeline Roofing & Fitting handles inspections, repairs, replacements, and new roof fitting. Book a free on-site inspection online.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-paper text-ink">{children}</body>
    </html>
  );
}
