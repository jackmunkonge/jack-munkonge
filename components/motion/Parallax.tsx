"use client";

import { useRef } from "react";
import { fadeUp, gsap, useMotion } from "./gsap";

/** On desktop the image drifts within its frame. */
export function Parallax({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, {
    desktop: (element) => {
      // Scaled up by more than it travels, so the frame is never left uncovered.
      gsap.fromTo(
        element.firstElementChild,
        { yPercent: -7, scale: 1.16 },
        { yPercent: 7, scale: 1.16, ease: "none", scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: true } },
      );
    },
    mobile: (element) => fadeUp(element),
  });
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      {children}
    </div>
  );
}
