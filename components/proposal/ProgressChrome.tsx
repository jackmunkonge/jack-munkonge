"use client";

import { useEffect, useRef } from "react";
import { Icon } from "../Icon";

/** Reading progress along the top, and the way to the printable version. */
export function ProgressChrome({ slug }: { slug: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const progress = distance > 0 ? Math.min(1, window.scrollY / distance) : 1;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    };
    // Pinned sections change the page height after load.
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div aria-hidden ref={bar} className="fixed inset-x-0 top-0 z-40 h-0.5 origin-left scale-x-0 bg-text-primary" />
      <a
        href={`/${slug}/document`}
        className="btn fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 gap-3 border border-border-strong bg-bg-raised pr-5.5 pl-5 shadow-floating hover:border-accent-hover hover:bg-accent"
      >
        <Icon name="download" />
        Save as PDF
      </a>
    </>
  );
}
