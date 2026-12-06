import { ClientList } from "@/components/site/ClientList";
import { ContactForm } from "@/components/site/ContactForm";
import { Hero } from "@/components/site/Hero";
import { ProjectList } from "@/components/site/ProjectList";
import { getHomepage, getSettings } from "@/lib/content";

/** "3 projects, 2025 — 2026", from the work that is shown. */
function workSummary(projects: { year?: number | null }[]) {
  const years = projects.map((project) => project.year).filter((year): year is number => Boolean(year));
  const count = `${projects.length} ${projects.length === 1 ? "project" : "projects"}`;
  if (years.length === 0) return count;
  const [first, last] = [Math.min(...years), Math.max(...years)];
  return first === last ? `${count}, ${first}` : `${count}, ${first} — ${last}`;
}

export default async function HomePage() {
  const [homepage, settings] = await Promise.all([getHomepage(), getSettings()]);
  const disciplines = [...new Set(homepage.projects.flatMap((project) => project.disciplines ?? []))];
  return (
    <>
      <Hero
        statement={homepage.heroStatement}
        intro={homepage.intro}
        fallback={settings.tagline || settings.name}
        eyebrow={settings.tagline}
        disciplines={disciplines}
        featured={homepage.projects[0]}
        feature={homepage.feature}
      />

      <section id="work" aria-labelledby="work-heading" className="page-x scroll-mt-4 pb-(--section-y)">
        <div className="mb-16 flex items-end justify-between gap-6 border-t border-border-strong pt-6 md:mb-28">
          <h2 id="work-heading" className="font-display text-headline">
            Selected work
          </h2>
          {homepage.projects.length > 0 && <p className="label hidden pb-1 text-text-muted sm:block">{workSummary(homepage.projects)}</p>}
        </div>
        {homepage.projects.length > 0 ? <ProjectList projects={homepage.projects} /> : <p className="text-text-muted">New work is on its way.</p>}
      </section>

      {homepage.clients.length > 0 && (
        <section id="clients" aria-labelledby="clients-heading" className="page-x scroll-mt-4 pb-(--section-y)">
          <div className="flex items-end justify-between gap-6 border-t border-border-strong pt-6 pb-8 md:pb-10">
            <h2 id="clients-heading" className="font-display text-headline">
              {homepage.clientsHeading}
            </h2>
          </div>
          <ClientList clients={homepage.clients} />
        </section>
      )}

      <section id="contact" aria-labelledby="contact-heading" className="page-x section-y grid scroll-mt-4 gap-12 border-t border-border-default bg-bg-surface md:grid-cols-12 md:gap-8">
        <div className="flex flex-col gap-7 md:col-span-5">
          <p className="label text-text-muted">Contact</p>
          <h2 id="contact-heading" className="font-display text-headline text-balance">
            Start a conversation
          </h2>
          <p className="text-text-muted">
            Send a note here, or write to{" "}
            <a href={`mailto:${settings.email}`} className="wrap-break-word text-text-primary underline underline-offset-4">
              {settings.email}
            </a>
            .
          </p>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <ContactForm email={settings.email} />
        </div>
      </section>
    </>
  );
}
