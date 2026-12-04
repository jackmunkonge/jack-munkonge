import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Jack Munkonge",
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
