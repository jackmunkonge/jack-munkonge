import Link from "next/link";
import { MobileMenu } from "./MobileMenu";
import { NAV_LINKS } from "./nav-links";

export function Nav({ name, tagline }: { name: string; tagline?: string | null }) {
  return (
    <header className="page-x flex items-center justify-between gap-4 border-b border-border-default py-1 md:grid md:grid-cols-[1fr_auto_1fr] md:py-2">
      <Link href="/" className="flex min-h-11 items-center font-display text-subtitle leading-none">
        {name}
      </Link>
      <p className="label hidden text-text-muted md:block">{tagline}</p>
      <nav aria-label="Main" className="hidden justify-self-end md:block">
        <ul className="-mr-4 flex gap-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="label flex min-h-11 items-center px-4 transition-colors hover:text-text-accent">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="md:hidden">
        <MobileMenu />
      </div>
    </header>
  );
}
