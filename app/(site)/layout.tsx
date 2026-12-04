import type { Metadata } from "next";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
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

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html lang="en" className={`${fontVariables} antialiased`} data-scroll-behavior="smooth">
      <body className="text-body">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-bg-surface focus:px-4 focus:py-3">
          Skip to content
        </a>
        <Nav name={settings.name} />
        <main id="main">{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  );
}
