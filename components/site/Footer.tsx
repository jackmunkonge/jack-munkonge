import type { SiteSetting } from "@/payload-types";

export function Footer({ settings }: { settings: Pick<SiteSetting, "name" | "email" | "linkedinUrl" | "githubUrl"> }) {
  const { name, email, linkedinUrl, githubUrl } = settings;
  const links = [
    { label: email, href: `mailto:${email}` },
    { label: "LinkedIn", href: linkedinUrl },
    { label: "GitHub", href: githubUrl },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <footer className="page-x overflow-hidden border-t border-border-default pt-10 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <ul className="flex flex-col gap-x-10 md:flex-row">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex min-h-11 items-center underline-offset-8 hover:underline"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <p aria-hidden className="mt-16 font-serif text-wordmark wrap-break-word">
        {name}
      </p>
    </footer>
  );
}
