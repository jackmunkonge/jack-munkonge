import type { Project } from "@/payload-types";
import { Picture } from "./Picture";

/** An editorial list that alternates which side the image sits on. */
export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ol>
      {projects.map((project, index) => {
        const flipped = index % 2 === 1;
        const cover = typeof project.cover === "object" ? project.cover : null;
        const client = typeof project.client === "object" ? project.client?.name : null;
        const details = [client, project.year, project.role].filter(Boolean).join(" · ");
        return (
          <li key={project.id} className="reveal border-t border-border-default pt-5 pb-16 md:pb-28">
            <article className="group relative grid gap-6 md:grid-cols-12 md:gap-8">
              <p className="label text-text-muted md:col-span-12">
                {String(index + 1).padStart(2, "0")} — Project
              </p>
              {cover && (
                <div className={`bleed-x overflow-hidden md:mx-0 md:row-start-2 ${flipped ? "md:col-span-7 md:col-start-6" : "md:col-span-7"}`}>
                  <Picture
                    media={cover}
                    sizes="(min-width: 768px) 56vw, 100vw"
                    className="aspect-3/2 w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className={`self-end md:row-start-2 ${flipped ? "md:col-span-4 md:col-start-1" : "md:col-span-4 md:col-start-9"}`}>
                <h3 className="font-serif text-title">
                  {project.externalUrl ? (
                    // Stretched over the whole article, so the image is clickable too.
                    <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                {details && <p className="mt-3 text-text-muted">{details}</p>}
                {project.summary && <p className="mt-4 max-w-prose">{project.summary}</p>}
                {Boolean(project.disciplines?.length) && (
                  <ul className="label mt-6 flex flex-wrap gap-x-5 gap-y-2 text-text-muted">
                    {project.disciplines!.map((discipline) => (
                      <li key={discipline}>{discipline}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
