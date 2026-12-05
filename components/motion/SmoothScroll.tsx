"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { gsap, MOTION, ScrollTrigger } from "./gsap";

/** Eases wheel scrolling and keeps ScrollTrigger in step with it. Touch scrolling stays native. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(MOTION, () => {
      const lenis = new Lenis();
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });
    // Web fonts change line heights, which moves every trigger below them.
    let mounted = true;
    document.fonts.ready.then(() => {
      if (!mounted) return;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    return () => {
      mounted = false;
      media.revert();
    };
  }, []);
  return children;
}
