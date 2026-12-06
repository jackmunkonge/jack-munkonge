import { cacheLife, cacheTag } from "next/cache";
import type { Client, Project } from "@/payload-types";
import { CACHE_TAGS } from "./cache-tags";
import { CONTACT_ADDRESS } from "./contact-email";
import { getPayloadClient } from "./payload";

// CMS edits expire these tags at once. The hourly refresh covers changes made outside the running app,
// such as seeding production from a laptop.

export async function getSettings() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.settings);
  const payload = await getPayloadClient();
  const settings = await payload.findGlobal({ slug: "siteSettings", depth: 1 });
  // A database that has not been filled in yet still renders.
  return { ...settings, name: settings.name || "Jack Munkonge", email: settings.email || CONTACT_ADDRESS };
}

/** Related documents that were populated; a deleted or unpopulated one is only an id. */
const populated = <T extends object>(items: (number | T)[] | null | undefined) =>
  (items ?? []).filter((item): item is T => typeof item === "object");

export async function getHomepage() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.homepage);
  const payload = await getPayloadClient();
  const homepage = await payload.findGlobal({ slug: "homepage", depth: 2 });

  // The ordered lists on the homepage win; with none chosen, fall back to whatever is marked featured.
  const featured = { where: { featured: { equals: true } }, sort: "order", limit: 12, depth: 1 };
  let projects = populated<Project>(homepage.featuredProjects);
  if (projects.length === 0) projects = (await payload.find({ collection: "projects", ...featured })).docs;
  let clients = populated<Client>(homepage.clients);
  if (clients.length === 0) clients = (await payload.find({ collection: "clients", ...featured })).docs;

  return {
    heroStatement: homepage.heroStatement,
    intro: homepage.intro,
    feature: homepage.feature,
    clientsHeading: homepage.clientsHeading || "Clients",
    projects,
    clients,
  };
}
