/**
 * Fills an empty database with an admin, the globals, placeholder work and a `demo` proposal.
 * Safe to run again: anything that already exists is left alone.
 *
 *   SEED_ADMIN_EMAIL=… SEED_ADMIN_PASSWORD=… SEED_DEMO_PASSWORD=… npm run seed
 */
import config from "@payload-config";
import { getPayload } from "payload";
import sharp from "sharp";
import { blobsTarget } from "../lib/storage";

const required = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`Set ${name} to run the seed.`);
  return value;
};

/** Lexical's stored shape for a run of plain paragraphs. */
const richText = (...paragraphs: string[]) => {
  const node = { direction: "ltr" as const, format: "" as const, indent: 0, version: 1 };
  return {
    root: {
      ...node,
      type: "root",
      children: paragraphs.map((text) => ({
        ...node,
        type: "paragraph",
        children: [{ type: "text", text, detail: 0, format: 0, mode: "normal", style: "", version: 1 }],
      })),
    },
  };
};

async function seed() {
  const demoPassword = required("SEED_DEMO_PASSWORD");
  const payload = await getPayload({ config });
  // This script runs outside Next, so there is no page cache to clear.
  const context = { disableRevalidate: true };
  const log = (message: string) => payload.logger.info(message);
  const target = blobsTarget();
  log(`Files go to ${target ? `Netlify Blobs (${target.mode})` : "the local media/ folder"}.`);

  const exists = async (collection: "users" | "projects" | "clients" | "proposals" | "media", field: string, value: string) =>
    (await payload.find({ collection, where: { [field]: { equals: value } }, limit: 1, depth: 0 })).docs[0];

  if ((await payload.count({ collection: "users" })).totalDocs === 0) {
    await payload.create({ context,
      collection: "users",
      data: { email: required("SEED_ADMIN_EMAIL"), password: required("SEED_ADMIN_PASSWORD") },
    });
    log("Created the admin user.");
  }

  /** A flat tonal rectangle, so layouts have something to hold until real work is uploaded. */
  const placeholder = async (alt: string, tone: string) => {
    const found = await exists("media", "alt", alt);
    if (found) return found.id;
    const data = await sharp({ create: { width: 2400, height: 1600, channels: 3, background: tone } })
      .jpeg()
      .toBuffer();
    const name = `${alt.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`;
    const doc = await payload.create({ context,
      collection: "media",
      data: { alt },
      file: { data, name, mimetype: "image/jpeg", size: data.length },
    });
    return doc.id;
  };

  const clientIds: number[] = [];
  for (const [index, [name, sector]] of [
    ["Northfold Studio", "Architecture"],
    ["Halden & Co", "Finance"],
    ["Meridian Gallery", "Arts"],
  ].entries()) {
    const found = await exists("clients", "name", name);
    const doc = found ?? (await payload.create({ context, collection: "clients", data: { name, sector, featured: true, order: index } }));
    clientIds.push(Number(doc.id));
  }

  const projectIds: number[] = [];
  for (const [index, project] of [
    { title: "Placeholder Project One", slug: "placeholder-one", year: 2026, tone: "#8c877d", disciplines: ["Design", "Build"] },
    { title: "Placeholder Project Two", slug: "placeholder-two", year: 2025, tone: "#5f6360", disciplines: ["Strategy"] },
    { title: "Placeholder Project Three", slug: "placeholder-three", year: 2025, tone: "#b3aa9b", disciplines: ["Engineering"] },
  ].entries()) {
    const found = await exists("projects", "slug", project.slug);
    if (found) {
      projectIds.push(Number(found.id));
      continue;
    }
    const { tone, ...data } = project;
    const doc = await payload.create({ context,
      collection: "projects",
      data: {
        ...data,
        client: clientIds[index],
        role: "Design and development",
        summary: "A short description of the work, its constraints and what changed because of it.",
        cover: Number(await placeholder(`${project.title} cover`, tone)),
        featured: true,
        order: index,
      },
    });
    projectIds.push(Number(doc.id));
  }

  if (!(await payload.findGlobal({ slug: "siteSettings", depth: 0 })).name) {
    await payload.updateGlobal({ context,
      slug: "siteSettings",
      data: {
        name: "Jack Munkonge",
        tagline: "Design and engineering",
        bio: "A short biography goes here.",
        email: "contact@jackmunkonge.com",
        githubUrl: "https://github.com/jackmunkonge",
      },
    });
    await payload.updateGlobal({ context,
      slug: "homepage",
      data: {
        heroStatement: richText("Quiet, considered software for people who care how it feels."),
        intro: "An introduction to the practice goes here.",
        featuredProjects: projectIds,
        clientsHeading: "Selected clients",
        clients: clientIds,
      },
    });
    log("Filled the site settings and homepage.");
  }

  if (!(await exists("proposals", "slug", "demo"))) {
    const image = Number(await placeholder("Demo proposal image", "#6e6a62"));
    await payload.create({ context,
      collection: "proposals",
      data: {
        title: "Demo proposal",
        slug: "demo",
        clientName: "Northfold Studio",
        password: demoPassword,
        status: "live",
        preparedFor: "The Northfold team",
        date: new Date().toISOString(),
        sections: [
          { blockType: "cover", title: "A new home for Northfold", subtitle: "A proposal for a site that matches the work", clientName: "Northfold Studio", date: new Date().toISOString() },
          {
            blockType: "summaryList",
            heading: "The short version",
            items: [
              { label: "The problem", text: "The current site no longer reflects the work." },
              { label: "The proposal", text: "A new site, designed and built in ten weeks." },
              { label: "The outcome", text: "A site the practice can update without a developer." },
            ],
          },
          {
            blockType: "galleryFeature",
            heading: "What it looks like",
            items: [{ image, title: "Homepage", text: "A placeholder picture." }],
            note: "Mockups are indicative.",
          },
          {
            blockType: "timelineGantt",
            heading: "Ten weeks, start to launch",
            phases: [
              { name: "Discovery", duration: "Weeks 1\u20132", startWeek: 1, weeks: 2 },
              { name: "Design", duration: "Weeks 3\u20135", startWeek: 3, weeks: 3 },
              { name: "Build", duration: "Weeks 6\u201310", startWeek: 6, weeks: 5 },
            ],
          },
          {
            blockType: "pricing",
            heading: "What you can buy",
            options: [
              { name: "Discovery", price: "\u00a33,000", description: "Interviews and a written brief." },
              { name: "Full project", price: "\u00a320,000", description: "Discovery, design and build.", featured: true },
            ],
            paymentNote: "Placeholder figures.",
          },
          {
            blockType: "nextSteps",
            heading: "Next steps",
            steps: [{ text: "Agree the scope" }, { text: "Pick a start date" }],
            email: "contact@jackmunkonge.com",
          },
        ],
      },
    });
    log("Created the demo proposal at /demo.");
  }
  log("Seed complete.");
}

await seed();
process.exit(0);
