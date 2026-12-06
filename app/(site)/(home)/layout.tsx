import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { getSettings } from "@/lib/content";

/** The public site's chrome. Proposals sit outside this group, so nothing competes with them. */
export default async function HomeLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-bg-surface focus:px-4 focus:py-3">
        Skip to content
      </a>
      <Nav name={settings.name} tagline={settings.tagline} />
      <main id="main">{children}</main>
      <Footer settings={settings} />
    </>
  );
}
