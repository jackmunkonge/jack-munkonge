import type { Project } from "@/payload-types";
import { Icon } from "../Icon";
import { Picture } from "./Picture";

/** An editorial list that alternates which side the image sits on. */
export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ol className="flex flex-col gap-20 md:gap-28">
      {projects.map((project, index) => {
        const flipped = index % 2 === 1;
        const cover = typeof project.cover === "object" ? project.cover : null;
        const client = typeof project.client === "object" ? project.client?.name : null;
        const details = [client, project.year, project.role].filter(Boolean).join(" · ");
        const disciplines = project.disciplines ?? [];
        return (
          <li key={project.id} className="reveal">
            <article className="group relative grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
              {cover && (
                <div className={`bleed-x overflow-hidden md:mx-0 md:row-start-1 ${flipped ? "md:col-span-7 md:col-start-6" : "md:col-span-7"}`}>
                  <Picture
                    media={cover}
                    sizes="(min-width: 768px) 56vw, 100vw"
                    className="aspect-3/2 w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className={`flex flex-col gap-4 md:row-start-1 ${flipped ? "md:col-span-4 md:col-start-1" : "md:col-span-4 md:col-start-9"}`}>
                <p className="font-display text-index text-text-accent">No. {String(index + 1).padStart(2, "0")}</p>
                <h3 className="font-display text-title text-balance">
                  {project.externalUrl ? (
                    // Stretched over the whole article, so the image is clickable too.
                    <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                {details && <p className="text-sm text-text-muted">{details}</p>}
                {project.summary && <p className="max-w-prose">{project.summary}</p>}
                {(disciplines.length > 0 || project.externalUrl) && (
                  <div className="mt-1 flex items-center justify-between gap-4 border-t border-border-default pt-3.5">
                    <ul className="label flex flex-wrap gap-x-3 text-text-muted">
                      {disciplines.map((discipline, i) => (
                        <li key={discipline}>
                          {i > 0 && <span aria-hidden>· </span>}
                          {discipline}
                        </li>
                      ))}
                    </ul>
                    {project.externalUrl && (
                      <span aria-hidden className="label flex items-center gap-1.5 py-1 transition-colors group-hover:text-text-accent">
                        View project <Icon name="up-right" />
                      </span>
                    )}
                  </div>
                )}
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
