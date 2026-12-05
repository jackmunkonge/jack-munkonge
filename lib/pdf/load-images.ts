import { getStorageFilePath } from "@payloadcms/plugin-cloud-storage/utilities";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Media, Proposal } from "../../payload-types";
import { openStore } from "../netlify-blobs-adapter";
import { getPayloadClient } from "../payload";
import { blobsTarget } from "../storage";
import { proposalMedia, toPdfImage } from "./images";

async function readUpload(media: Media): Promise<Buffer> {
  const filename = media.sizes?.hero?.filename ?? media.filename;
  if (!filename) throw new Error(`Media ${media.id} has no file`);
  const target = blobsTarget();
  if (!target) return readFile(path.join(process.cwd(), "media", path.basename(filename)));

  const { collections } = await getPayloadClient();
  const key = await getStorageFilePath({ collection: collections.media.config, doc: media, filename } as unknown as Parameters<typeof getStorageFilePath>[0]);
  const data = await openStore(target).get(key, { type: "arrayBuffer" });
  if (!data) throw new Error(`Media ${media.id} is missing from storage`);
  return Buffer.from(data);
}

/** Fails rather than leaving a picture out: a PDF is either complete or not made. */
export async function loadImages(proposal: Proposal) {
  const entries = await Promise.all(proposalMedia(proposal).map(async (media) => [media.id, await toPdfImage(await readUpload(media))] as const));
  return new Map(entries);
}
