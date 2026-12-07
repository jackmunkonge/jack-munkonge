"use client";

import { useEffect, useRef, useState } from "react";
import { Picture } from "@/components/site/Picture";
import type { Media } from "@/payload-types";

export interface GalleryItem {
  id: string;
  media: Media;
  title: string;
  text?: string | null;
}

type GalleryProps = { heading: string; items: GalleryItem[]; note?: string | null } & (
  | { layout: "feature" | "grid" }
  /** One picture, with the screens held back named behind it. */
  | { layout: "stack"; label?: string | null; text?: string | null; later: { id: string; title: string }[]; laterLabel?: string | null }
);

const fullSrc = (media: Media) => media.sizes?.hero?.url ?? media.url ?? "";

/** A picture that opens full screen. Without scripts it is simply a picture. */
function Shot({ item, index, sizes, className, open }: { item: GalleryItem; index: number; sizes: string; className: string; open: (index: number) => void }) {
  return (
    <button type="button" onClick={() => open(index)} aria-label={`Open ${item.title} full screen`} className={`group/shot relative block cursor-zoom-in overflow-hidden bg-bg-surface ${className}`}>
      <Picture media={item.media} sizes={sizes} className="size-full object-cover transition-transform duration-500 group-hover/shot:scale-[1.02]" />
    </button>
  );
}

export function Gallery(props: GalleryProps) {
  const { heading, layout, items, note } = props;
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const count = items.length;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (current === null) {
      if (element.open) element.close();
      return;
    }
    if (!element.open) element.showModal();
    // The page is held still behind the picture, including under smooth scrolling.
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [current]);

  const step = (by: number) => setCurrent((value) => (value === null ? value : (value + by + count) % count));
  const shown = current === null ? null : items[current];
  const note_ = note && <p className="label text-text-muted">{note}</p>;

  const caption = (item: GalleryItem) => (
    <>
      <h3 className="font-display text-title wrap-break-word">{item.title}</h3>
      {item.text && <p className="text-sm text-text-muted">{item.text}</p>}
    </>
  );

  const title = <h2 className="font-display text-section text-balance wrap-break-word">{heading}</h2>;

  const body =
    props.layout === "stack" ? (
      <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-(--gutter)">
        <div className="flex flex-col items-start gap-6 md:col-span-4">
          {props.label && <p className="label text-text-accent">{props.label}</p>}
          {title}
          {props.text && <p className="whitespace-pre-line text-text-muted">{props.text}</p>}
          {note_}
        </div>
        <div className="flex flex-col md:col-span-8">
          {/* Furthest back first, each a little narrower than the one in front of it. */}
          <ul>
            {props.later.map((screen, index) => (
              <li key={screen.id} style={{ marginInline: `${(props.later.length - index) * 0.75}rem` }} className="border border-b-0 border-border-default bg-bg-surface px-4 py-3">
                <p className="label text-text-accent wrap-break-word">
                  {screen.title}
                  {props.laterLabel && ` · ${props.laterLabel}`}
                </p>
              </li>
            ))}
          </ul>
          <figure className="border border-border-default bg-bg-surface">
            <div aria-hidden className="flex gap-1.5 p-3">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="size-2 rounded-full bg-border-default" />
              ))}
            </div>
            <Shot item={items[0]} index={0} sizes="(min-width: 768px) 60vw, 100vw" open={setCurrent} className="aspect-16/10 w-full" />
            <figcaption className="flex flex-col gap-2 p-5">{caption(items[0])}</figcaption>
          </figure>
        </div>
      </div>
    ) : layout === "grid" ? (
      <ul className={`grid gap-6 ${count > 1 ? "md:grid-cols-2" : ""}`}>
        {items.map((item, index) => (
          <li key={item.id} className="flex flex-col gap-5 bg-bg-surface p-5 md:flex-row md:items-end md:gap-6">
            <Shot item={item} index={index} sizes="(min-width: 768px) 22vw, 90vw" open={setCurrent} className="aspect-4/3 md:w-1/2 md:shrink-0" />
            <div className="flex flex-col gap-2">{caption(item)}</div>
          </li>
        ))}
      </ul>
    ) : (
      <div className="grid gap-10 md:grid-cols-12 md:gap-(--gutter)">
        <div className={`flex flex-col gap-5 ${count > 1 ? "md:col-span-8" : "md:col-span-12"}`}>
          <Shot item={items[0]} index={0} sizes="(min-width: 768px) 60vw, 100vw" open={setCurrent} className="aspect-4/3" />
          <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-8">{caption(items[0])}</div>
        </div>
        {count > 1 && (
          <ul className="flex flex-col gap-8 md:col-span-4">
            {items.slice(1).map((item, offset) => (
              <li key={item.id} className="grid grid-cols-[7rem_1fr] gap-4 md:grid-cols-[8rem_1fr]">
                <Shot item={item} index={offset + 1} sizes="160px" open={setCurrent} className="aspect-3/4" />
                <div className="flex flex-col gap-2">{caption(item)}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    );

  return (
    <section data-theme={layout === "feature" ? undefined : "lilac"} className={`page-x section-y flex flex-col gap-12 ${layout === "feature" ? "border-t border-border-default" : "bg-bg-canvas"}`}>
      {layout !== "stack" && title}
      {body}
      {layout !== "stack" && note_}
      <dialog
        ref={dialog}
        data-lenis-prevent
        aria-label={shown ? shown.title : "Picture"}
        onClose={() => setCurrent(null)}
        onClick={(event) => event.target === event.currentTarget && setCurrent(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-bg-surface p-0 text-text-primary backdrop:bg-text-primary/40"
      >
        {shown && (
          <div className="flex h-full flex-col gap-4 p-4 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="label text-text-muted">
                {shown.title}
                {count > 1 && ` · ${(current ?? 0) + 1} / ${count}`}
              </p>
              <button type="button" onClick={() => setCurrent(null)} className="btn btn-secondary">
                Close
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center gap-4">
              {count > 1 && (
                <button type="button" onClick={() => step(-1)} aria-label="Previous picture" className="btn btn-secondary hidden shrink-0 md:inline-flex">
                  ← Prev
                </button>
              )}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={fullSrc(shown.media)} alt={shown.media.alt} className="min-h-0 min-w-0 flex-1 self-stretch object-contain" />
              {count > 1 && (
                <button type="button" onClick={() => step(1)} aria-label="Next picture" className="btn btn-secondary hidden shrink-0 md:inline-flex">
                  Next →
                </button>
              )}
            </div>
            {count > 1 && (
              <div className="flex justify-between md:hidden">
                <button type="button" onClick={() => step(-1)} className="btn btn-secondary">
                  ← Prev
                </button>
                <button type="button" onClick={() => step(1)} className="btn btn-secondary">
                  Next →
                </button>
              </div>
            )}
            {shown.text && <p className="max-w-prose text-text-muted">{shown.text}</p>}
          </div>
        )}
      </dialog>
    </section>
  );
}
