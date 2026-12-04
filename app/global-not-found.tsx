import type { Metadata } from "next";
import { NotFoundMessage } from "@/components/site/NotFoundMessage";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** For addresses that match no route at all. It has no layout around it, so it needs no database. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body className="text-body">
        <main>
          <NotFoundMessage />
        </main>
      </body>
    </html>
  );
}
