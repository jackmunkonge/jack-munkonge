import type { Metadata } from "next";
import { getSettings } from "@/lib/content";
import { getEnv } from "@/lib/env";
import { fontVariables } from "../fonts";
import "../globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const { name, tagline, bio, defaultOgImage } = await getSettings();
  const description = bio || tagline || undefined;
  const image = typeof defaultOgImage === "object" ? (defaultOgImage?.sizes?.card?.url ?? defaultOgImage?.url) : undefined;
  return {
    metadataBase: new URL(getEnv().NEXT_PUBLIC_SITE_URL),
    title: { default: tagline ? `${name} · ${tagline}` : name, template: `%s · ${name}` },
    description,
    openGraph: { type: "website", siteName: name, description, images: image ? [image] : undefined },
  };
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`} data-scroll-behavior="smooth">
      <body className="text-body">{children}</body>
    </html>
  );
}
