"use client";

import { useRef } from "react";
import { fadeUp, useMotion } from "./gsap";

/** Fades each element matching `targets` up as it arrives, or the whole wrapper without it. */
export function FadeUp({ targets, className, children }: { targets?: string; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const setup = (element: HTMLDivElement) => {
    for (const target of targets ? element.querySelectorAll(targets) : [element]) fadeUp(target);
  };
  useMotion(ref, { desktop: setup, mobile: setup });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
