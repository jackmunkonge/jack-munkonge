import { Icon } from "@/components/Icon";
import { Parallax } from "@/components/motion/Parallax";
import { RevealLines } from "@/components/motion/RevealLines";
import { Picture } from "@/components/site/Picture";
import type { BlockProps } from "../types";

export function SelectedWorkScroll({ block }: BlockProps<"selectedWork">) {
  const projects = block.projects.filter((project) => typeof project === "object");
  if (projects.length === 0) return null;
  return (
    <section className="page-x section-y border-t border-border-default">
      <RevealLines className="font-display text-section text-balance wrap-break-word">{block.heading}</RevealLines>
      <ol className="mt-12 grid gap-16 md:mt-24 md:gap-28">
        {projects.map((project, index) => {
          const cover = typeof project.cover === "object" ? project.cover : null;
          const client = typeof project.client === "object" ? project.client?.name : null;
          const details = [client, project.year, project.role].filter(Boolean).join(" · ");
          const disciplines = project.disciplines ?? [];
          const flipped = index % 2 === 1;
          return (
            <li key={project.id} className="group relative grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
              {cover && (
                <Parallax className={`bleed-x aspect-3/2 md:mx-0 md:row-start-1 ${flipped ? "md:col-span-7 md:col-start-6" : "md:col-span-7"}`}>
                  <Picture media={cover} sizes="(min-width: 768px) 56vw, 100vw" className="size-full object-cover" />
                </Parallax>
              )}
              <div className={`flex flex-col gap-4 md:row-start-1 ${flipped ? "md:col-span-4 md:col-start-1" : "md:col-span-4 md:col-start-9"}`}>
                <p className="font-display text-index text-text-accent">No. {String(index + 1).padStart(2, "0")}</p>
                <h3 className="font-display text-title text-balance wrap-break-word">{project.title}</h3>
                {details && <p className="text-sm text-text-muted">{details}</p>}
                {project.summary && <p className="max-w-prose">{project.summary}</p>}
                {(disciplines.length > 0 || project.externalUrl) && (
                  <div className="mt-1 flex items-center justify-between gap-4 border-t border-border-default pt-3.5">
                    <p className="label text-text-muted">{disciplines.join(" · ")}</p>
                    {project.externalUrl && (
                      <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="label flex min-h-11 items-center gap-1.5 transition-colors hover:text-text-accent">
                        Visit <span className="sr-only">{project.title}</span> <Icon name="up-right" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
