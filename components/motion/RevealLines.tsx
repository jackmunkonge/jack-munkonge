"use client";

import { useRef } from "react";
import { fadeUp, gsap, SplitText, useMotion } from "./gsap";

interface RevealLinesProps {
  as?: "h1" | "h2" | "p";
  /** Play as the page opens instead of waiting to be scrolled to. */
  onLoad?: boolean;
  className?: string;
  children: string;
}

/** Each line rises from behind a mask on desktop. */
export function RevealLines({ as: Tag = "h2", onLoad = false, className, children }: RevealLinesProps) {
  const ref = useRef<HTMLElement>(null);
  const show = (element: HTMLElement) => element.removeAttribute("data-pending");

  useMotion(ref, {
    desktop: (element) => {
      SplitText.create(element, {
        type: "lines",
        mask: "lines",
        linesClass: "reveal-line",
        // Splits again once fonts load or the width changes.
        autoSplit: true,
        // Only headings may carry the label SplitText adds to keep split text readable.
        aria: Tag === "p" ? "none" : "auto",
        onSplit: (split) => {
          show(element);
          return gsap.from(split.lines, {
            yPercent: 110,
            duration: 1.1,
            stagger: 0.12,
            ease: "power4.out",
            scrollTrigger: onLoad ? undefined : { trigger: element, start: "clamp(top 85%)", once: true },
          });
        },
      });
    },
    mobile: (element) => {
      fadeUp(element, onLoad);
      show(element);
    },
  });

  return (
    // Anything that opens on screen is held back until it can animate; see `[data-pending]` in the CSS.
    <Tag ref={ref as React.Ref<HTMLHeadingElement>} className={className} data-pending={onLoad || undefined}>
      {children}
    </Tag>
  );
}
