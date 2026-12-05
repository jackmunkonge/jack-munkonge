"use client";

import { useRef } from "react";
import { fadeUp, gsap, SplitText, useMotion } from "./gsap";

/** On desktop the words darken one by one as the sentence is scrolled through. */
export function ScrubWords({ className, children }: { className?: string; children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useMotion(ref, {
    desktop: (element) => {
      SplitText.create(element, {
        type: "words",
        aria: "none",
        autoSplit: true,
        onSplit: (split) =>
          gsap.fromTo(
            split.words,
            { opacity: 0.2 },
            { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: element, start: "clamp(top 75%)", end: "clamp(bottom 45%)", scrub: true } },
          ),
      });
    },
    mobile: (element) => fadeUp(element),
  });
  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
