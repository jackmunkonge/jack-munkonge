import type { SiteSetting } from "@/payload-types";

export function Footer({ settings }: { settings: Pick<SiteSetting, "email" | "linkedinUrl" | "githubUrl"> }) {
  const { email, linkedinUrl, githubUrl } = settings;
  const links = [
    { label: email, href: `mailto:${email}` },
    { label: "LinkedIn", href: linkedinUrl },
    { label: "GitHub", href: githubUrl },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <footer className="page-x border-t border-border-default pt-10 pb-[max(2rem,env(safe-area-inset-bottom))]">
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
    </footer>
  );
}
