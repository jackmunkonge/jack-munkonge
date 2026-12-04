import { APIError, type CollectionConfig } from "payload";
import { isAdmin } from "../lib/access";
import { CACHE_TAGS } from "../lib/cache-tags";
import { revalidates } from "../lib/revalidate";
import { MAX_UPLOAD_BYTES } from "../lib/uploads";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    // Anyone may fetch a file by its address, but only an admin may list the library: a listing would
    // reveal the images (and alt text) used inside private proposals. Returning a query rather than
    // `true` also makes Payload load the matching document before the storage adapter serves it.
    read: ({ req, isReadingStaticFile }) => Boolean(req.user) || (isReadingStaticFile ? { id: { exists: true } } : false),
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  upload: {
    staticDir: "media",
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif", "image/svg+xml"],
    adminThumbnail: "thumb",
    focalPoint: true,
    imageSizes: [
      { name: "thumb", width: 600, withoutEnlargement: true, formatOptions: { format: "webp" } },
      { name: "card", width: 1200, withoutEnlargement: true, formatOptions: { format: "webp" } },
      { name: "hero", width: 2400, withoutEnlargement: true, formatOptions: { format: "webp" } },
    ],
  },
  hooks: {
    // Images appear on the homepage and as the default sharing image.
    ...revalidates(CACHE_TAGS.homepage, CACHE_TAGS.settings),
    // The request parser already enforces this for HTTP uploads; this also covers the Local API.
    beforeValidate: [
      ({ data, req }) => {
        if (req.file && req.file.size > MAX_UPLOAD_BYTES) {
          throw new APIError("Images must be 4 MB or smaller.", 413, undefined, true);
        }
        return data;
      },
    ],
  },
  fields: [
    { name: "alt", type: "text", required: true },
    { name: "caption", type: "text" },
  ],
};
