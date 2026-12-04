import { getStore, type Store } from "@netlify/blobs";
import type { Adapter } from "@payloadcms/plugin-cloud-storage/types";
import { getStorageFilePath } from "@payloadcms/plugin-cloud-storage/utilities";
import { readFile } from "node:fs/promises";
import type { BlobsTarget } from "./storage";

const STORE_NAME = "media";

export function openStore(target: BlobsTarget): Store {
  // Strong consistency, so a replaced or deleted file is never served from a stale edge copy.
  return target.mode === "remote"
    ? getStore({ name: STORE_NAME, consistency: "strong", siteID: target.siteID, token: target.token })
    : getStore({ name: STORE_NAME, consistency: "strong" });
}

/** Stores uploads in Netlify Blobs and serves them back through Payload's file route. */
export const netlifyBlobsAdapter =
  (open: () => Store): Adapter =>
  ({ collection, prefix: collectionPrefix }) => ({
    name: "netlify-blobs",

    async handleUpload({ file, storageFilePath }) {
      const bytes = file.tempFilePath ? await readFile(file.tempFilePath) : file.buffer;
      await open().set(storageFilePath, new Blob([new Uint8Array(bytes)]), {
        metadata: { contentType: file.mimeType },
      });
    },

    async handleDelete({ storageFilePath }) {
      await open().delete(storageFilePath);
    },

    async staticHandler(req, { doc, headers: incoming, params }) {
      const key = await getStorageFilePath({
        collection,
        collectionPrefix,
        doc,
        filename: params.filename,
        prefixQueryParam: params.prefix,
        req,
      });
      const entry = await open().getWithMetadata(key, { type: "arrayBuffer" });
      if (!entry) return new Response("Not found", { status: 404 });

      const contentType = String(entry.metadata.contentType ?? "application/octet-stream");
      const headers = new Headers(incoming);
      headers.set("Content-Type", contentType);
      headers.set("Cache-Control", "public, max-age=86400");
      headers.set("X-Content-Type-Options", "nosniff");
      // An SVG opened directly is a document that can run script; sandbox it.
      if (contentType === "image/svg+xml") {
        headers.set("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; sandbox");
      }
      if (entry.etag) {
        headers.set("ETag", entry.etag);
        if (req.headers.get("if-none-match") === entry.etag) return new Response(null, { status: 304, headers });
      }
      headers.set("Content-Length", String(entry.data.byteLength));
      return new Response(entry.data, { headers });
    },
  });
