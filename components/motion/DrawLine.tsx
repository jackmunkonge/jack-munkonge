"use client";

import { useRef } from "react";
import { fadeUp, gsap, useMotion } from "./gsap";

/** A rule beside its content that draws downwards with the scroll on desktop. */
export function DrawLine({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, {
    desktop: (element) => {
      const scrollTrigger = { trigger: element, start: "clamp(top 70%)", end: "clamp(bottom 60%)", scrub: true };
      gsap.fromTo(element.querySelector("[data-line]"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger });
    },
    mobile: (element) => element.querySelectorAll("li").forEach((item) => fadeUp(item)),
  });
  return (
    <div ref={ref} className={`relative ${className ?? ""}`}>
      <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-border-default" />
      <span aria-hidden data-line className="absolute inset-y-0 left-0 w-px origin-top bg-text-primary" />
      {children}
    </div>
  );
}
