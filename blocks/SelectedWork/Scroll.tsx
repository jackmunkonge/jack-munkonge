import { Parallax } from "@/components/motion/Parallax";
import { RevealLines } from "@/components/motion/RevealLines";
import { Picture } from "@/components/site/Picture";
import type { BlockProps } from "../types";

export function SelectedWorkScroll({ block }: BlockProps<"selectedWork">) {
  const projects = block.projects.filter((project) => typeof project === "object");
  if (projects.length === 0) return null;
  return (
    <section className="page-x section-y border-t border-border-default">
      <RevealLines className="font-serif text-title text-balance wrap-break-word">{block.heading}</RevealLines>
      <ol className="mt-12 grid gap-16 md:mt-24 md:gap-32">
        {projects.map((project, index) => {
          const cover = typeof project.cover === "object" ? project.cover : null;
          const client = typeof project.client === "object" ? project.client?.name : null;
          const details = [client, project.year].filter(Boolean).join(" · ");
          return (
            <li key={project.id} className={`md:w-[68%] ${index % 2 === 1 ? "md:justify-self-end" : ""}`}>
              {cover && (
                <Parallax className="bleed-x aspect-4/3 md:mx-0">
                  <Picture media={cover} sizes="(min-width: 768px) 65vw, 100vw" className="size-full object-cover" />
                </Parallax>
              )}
              <h3 className="mt-5 font-serif text-title wrap-break-word">{project.title}</h3>
              {details && <p className="mt-2 text-text-muted">{details}</p>}
              {project.summary && <p className="mt-3 max-w-prose">{project.summary}</p>}
              {project.externalUrl && (
                <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="label mt-2 inline-flex min-h-11 items-center underline underline-offset-8">
                  Visit <span className="sr-only">{project.title}</span>
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
