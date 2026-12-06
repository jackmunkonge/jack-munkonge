import type { SiteSetting } from "@/payload-types";

export function Footer({ settings }: { settings: Pick<SiteSetting, "name" | "email" | "linkedinUrl" | "githubUrl"> }) {
  const { name, email, linkedinUrl, githubUrl } = settings;
  const links = [
    { label: email, href: `mailto:${email}` },
    { label: "LinkedIn", href: linkedinUrl },
    { label: "GitHub", href: githubUrl },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <footer className="page-x flex flex-col gap-6 border-t border-border-default pt-10 pb-[max(2rem,env(safe-area-inset-bottom))] md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8 md:py-6">
      <p className="font-display text-subtitle leading-none">{name}</p>
      <ul className="flex flex-col gap-x-9 text-sm md:flex-row">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex min-h-11 items-center transition-colors hover:text-text-accent"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-sm text-text-muted md:justify-self-end">© {name}</p>
    </footer>
  );
}
