import Link from "next/link";
import { MobileMenu } from "./MobileMenu";
import { NAV_LINKS } from "./nav-links";

export function Nav({ name }: { name: string }) {
  return (
    <header className="page-x flex items-center justify-between gap-4 border-b border-border-default py-3 md:py-5">
      <Link href="/" className="flex min-h-11 items-center font-serif text-2xl leading-none">
        {name}
      </Link>
      <nav aria-label="Main" className="hidden md:block">
        <ul className="flex gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="label flex min-h-11 items-center underline-offset-8 hover:underline">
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
