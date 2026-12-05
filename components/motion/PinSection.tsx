"use client";

import { useRef } from "react";
import { fadeUp, gsap, useMotion } from "./gsap";

/**
 * On desktop the section holds still while its `[data-track]` slides sideways. Style the sideways layout
 * with `group-data-pinned:`, so it only applies while pinned. Content that already fits, or is too tall to
 * pin without being cut off, stays as it is and fades up like it does on phones.
 */
export function PinSection({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const fadeItems = (element: HTMLElement) => element.querySelectorAll("[data-track] > *").forEach((item) => fadeUp(item));

  useMotion(ref, {
    desktop: (element) => {
      const track = element.querySelector<HTMLElement>("[data-track]");
      if (!track) return;
      const unpin = () => element.removeAttribute("data-pinned");
      element.setAttribute("data-pinned", "");
      const distance = () => track.scrollWidth - track.clientWidth;
      if (distance() <= 0 || element.offsetHeight > window.innerHeight) {
        unpin();
        fadeItems(element);
        return;
      }
      gsap.to(track.children, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: element, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: true, invalidateOnRefresh: true },
      });
      return unpin;
    },
    mobile: fadeItems,
  });

  return (
    <div ref={ref} className={`group ${className ?? ""}`}>
      {children}
    </div>
  );
}
