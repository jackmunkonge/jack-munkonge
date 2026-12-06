import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import type { Homepage, Project } from "@/payload-types";
import { Icon } from "../Icon";
import { Picture } from "./Picture";

// The statement sits inside the page's <h1>, so its paragraphs become block spans.
const headingConverters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  paragraph: ({ node, nodesToJSX }) => <span className="block">{nodesToJSX({ nodes: node.children })}</span>,
});

interface HeroProps {
  statement: Homepage["heroStatement"];
  intro?: string | null;
  fallback: string;
  eyebrow?: string | null;
  /** What the work covers, drawn from the featured projects. */
  disciplines: string[];
  /** The project shown as a plate beneath the introduction. */
  featured?: Project;
  /** The full-width image; when it has none, the featured project's cover stands in. */
  feature?: Homepage["feature"];
}

export function Hero({ statement, intro, fallback, eyebrow, disciplines, featured, feature }: HeroProps) {
  const chosen = typeof feature?.image === "object" ? feature.image : null;
  const projectCover = typeof featured?.cover === "object" ? featured.cover : null;
  const image = chosen ?? projectCover;
  const client = typeof featured?.client === "object" ? featured.client?.name : null;
  const caption = chosen ? feature?.caption : [featured?.title, client && `for ${client}`].filter(Boolean).join(", ");
  const detail = chosen ? feature?.detail : featured?.year;
  return (
    <>
      <section className="page-x flex flex-col gap-14 pt-20 pb-20 md:gap-22 md:pt-34 md:pb-28">
        <div className="label flex items-center justify-between gap-6 text-text-muted">
          <p>{eyebrow}</p>
          <p aria-hidden className="flex items-center gap-2">
            Scroll <Icon name="down" />
          </p>
        </div>
        <h1 className="font-display text-display text-balance">
          {statement ? <RichText data={statement} converters={headingConverters} disableContainer /> : fallback}
        </h1>
        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-8">
          {disciplines.length > 0 && (
            <div className="flex flex-col gap-2.5 md:col-span-4">
              <h2 className="label text-text-muted">Disciplines</h2>
              <p className="font-display text-index">{disciplines.join(", ")}</p>
            </div>
          )}
          <div className="flex flex-col gap-9 md:col-span-6 md:col-start-7">
            {intro && <p className="max-w-prose text-lead text-text-muted">{intro}</p>}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="#contact" className="btn btn-secondary">
                Start a conversation <Icon name="arrow-right" />
              </a>
              <a href="#work" className="btn btn-link">
                Selected work <Icon name="down" size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {image && (
        <figure className="page-x pb-(--section-y)">
          <div className="aspect-3/2 overflow-hidden md:aspect-2/1">
            <Picture media={image} sizes="(min-width: 1440px) 1280px, 100vw" className="size-full object-cover" />
          </div>
          {(caption || detail) && (
            <figcaption className="mt-4 flex justify-between gap-6 text-sm text-text-muted">
              <span>
                <span className="font-display">Fig. 1</span>
                {caption && <> — {caption}</>}
              </span>
              {detail && <span>{detail}</span>}
            </figcaption>
          )}
        </figure>
      )}
    </>
  );
}
