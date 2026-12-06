import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { renderScroll } from "@/blocks/registry";
import { previewBlock, previewTypes } from "@/lib/block-previews";

// Development only and never shown to visitors, so there is no instant shell to build.
export const instant = false;

export const metadata: Metadata = { title: "Block preview", robots: { index: false, follow: false } };

export function generateStaticParams() {
  return previewTypes.map((type) => ({ type }));
}

/** One block with sample content, photographed by `npm run previews`. Development only. */
export default async function BlockPreviewPage({ params }: PageProps<"/block-previews/[type]">) {
  if (process.env.NODE_ENV === "production") notFound();
  const block = previewBlock((await params).type);
  if (!block) notFound();
  return <main>{renderScroll(block, { clientName: "Client name" }, block.blockType)}</main>;
}
