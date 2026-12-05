"use client";

import { useRef } from "react";
import { fadeUp, gsap, useMotion } from "./gsap";

/** On desktop the frame opens out to full width while the image inside settles from a slight zoom. */
export function ClipReveal({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, {
    desktop: (element) => {
      const scrollTrigger = { trigger: element, start: "clamp(top 90%)", end: "clamp(top 15%)", scrub: true };
      gsap.fromTo(element, { clipPath: "inset(14% 12% 14% 12%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger });
      gsap.fromTo(element.firstElementChild, { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { ...scrollTrigger, end: "bottom top" } });
    },
    mobile: (element) => fadeUp(element),
  });
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      {children}
    </div>
  );
}
