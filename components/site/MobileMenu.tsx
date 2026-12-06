"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { Sheet } from "@/components/Sheet";
import { NAV_LINKS } from "./nav-links";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <button ref={button} type="button" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(true)} className="label -mr-2 min-h-11 px-2">
        Menu
      </button>
      {open && (
        <Sheet title="Menu" onClose={close}>
          <nav aria-label="Menu">
            <ul className="divide-y divide-border-default">
              {NAV_LINKS.map((link, index) => (
                <li key={link.href}>
                  {/* Close without moving focus back, which would fight the jump to the section. */}
                  <Link href={link.href} autoFocus={index === 0} onClick={() => setOpen(false)} className="flex min-h-14 items-center font-display text-title">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Sheet>
      )}
    </>
  );
}
