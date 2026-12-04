import type { Media } from "@/payload-types";

/**
 * Serves the sizes Payload generated at upload, so no image is resized per request (which would spend
 * hosting credits). Vector files have no sizes and are served as they are.
 */
export function Picture({ media, sizes, className }: { media: Media; sizes: string; className?: string }) {
  const variants = [media.sizes?.thumb, media.sizes?.card, media.sizes?.hero].filter(
    (size): size is { url: string; width: number } => Boolean(size?.url && size.width),
  );
  // A small original yields identical widths, and a width may only be listed once.
  const byWidth = new Map(variants.map((size) => [size.width, size.url]));
  const srcSet = [...byWidth].map(([width, url]) => `${url} ${width}w`).join(", ");
  if (!media.url) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={media.sizes?.card?.url ?? media.url}
      srcSet={srcSet || undefined}
      sizes={srcSet ? sizes : undefined}
      alt={media.alt}
      width={media.width ?? undefined}
      height={media.height ?? undefined}
      loading="lazy"
      decoding="async"
      style={{ objectPosition: `${media.focalX ?? 50}% ${media.focalY ?? 50}%` }}
      className={className}
    />
  );
}
