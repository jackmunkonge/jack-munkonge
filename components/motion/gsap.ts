"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText };

export const MOTION = "(prefers-reduced-motion: no-preference)";
const DESKTOP = `(min-width: 768px) and ${MOTION}`;
const MOBILE = `(max-width: 767.98px) and ${MOTION}`;

/** May return its own cleanup, for anything GSAP does not undo by itself. */
type Setup<T> = (element: T) => void | (() => void);

/**
 * Runs the setup that suits the screen, and reverts it when the screen changes. Neither runs for visitors
 * who ask for reduced motion, so markup must be complete and readable before any of this.
 */
export function useMotion<T extends HTMLElement>(ref: RefObject<T | null>, setups: { desktop: Setup<T>; mobile: Setup<T> }) {
  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const media = gsap.matchMedia();
      media.add(DESKTOP, () => setups.desktop(element));
      media.add(MOBILE, () => setups.mobile(element));
      return () => media.revert();
    },
    { scope: ref },
  );
}

/** The simple entrance used on phones, and on desktop where nothing richer is called for. */
export function fadeUp(target: Element, onLoad = false) {
  // Opacity rather than visibility, so screen readers can reach text that has not been scrolled to.
  gsap.from(target, {
    y: 24,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: onLoad ? undefined : { trigger: target, start: "clamp(top 92%)", once: true },
  });
}
