import { ClientList } from "@/components/site/ClientList";
import { ContactForm } from "@/components/site/ContactForm";
import { Hero } from "@/components/site/Hero";
import { ProjectList } from "@/components/site/ProjectList";
import { getHomepage, getSettings } from "@/lib/content";

export default async function HomePage() {
  const [homepage, settings] = await Promise.all([getHomepage(), getSettings()]);
  return (
    <>
      <Hero statement={homepage.heroStatement} intro={homepage.intro} fallback={settings.tagline || settings.name} />

      <section id="work" aria-labelledby="work-heading" className="page-x scroll-mt-4">
        <h2 id="work-heading" className="label mb-5">
          Selected work
        </h2>
        {homepage.projects.length > 0 ? <ProjectList projects={homepage.projects} /> : <p className="pb-16 text-text-muted">New work is on its way.</p>}
      </section>

      {homepage.clients.length > 0 && (
        <section id="clients" aria-labelledby="clients-heading" className="page-x scroll-mt-4 pb-(--section-y)">
          <h2 id="clients-heading" className="label mb-5">
            {homepage.clientsHeading}
          </h2>
          <ClientList clients={homepage.clients} />
        </section>
      )}

      <section id="contact" aria-labelledby="contact-heading" className="page-x section-y grid scroll-mt-4 gap-12 border-t border-border-default md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <h2 id="contact-heading" className="font-serif text-title">
            Start a conversation
          </h2>
          <p className="mt-4 text-text-muted">
            Send a note here, or write to{" "}
            <a href={`mailto:${settings.email}`} className="wrap-break-word text-text-primary underline underline-offset-4">
              {settings.email}
            </a>
            .
          </p>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <ContactForm email={settings.email} />
        </div>
      </section>
    </>
  );
}
