import { postgresAdapter } from "@payloadcms/db-postgres";
import { resendAdapter } from "@payloadcms/email-resend";
import { cloudStoragePlugin } from "@payloadcms/plugin-cloud-storage";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "node:path";
import { buildConfig } from "payload";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { Clients } from "./collections/Clients";
import { ContactMessages } from "./collections/ContactMessages";
import { Media } from "./collections/Media";
import { Projects } from "./collections/Projects";
import { Proposals } from "./collections/Proposals";
import { RateLimits } from "./collections/RateLimits";
import { Users } from "./collections/Users";
import { Homepage } from "./globals/Homepage";
import { SiteSettings } from "./globals/SiteSettings";
import { CONTACT_ADDRESS } from "./lib/contact-email";
import { strictSsl } from "./lib/database-url";
import { getEnv } from "./lib/env";
import { netlifyBlobsAdapter, openStore } from "./lib/netlify-blobs-adapter";
import { blobsTarget } from "./lib/storage";
import { MAX_UPLOAD_BYTES } from "./lib/uploads";

// `import.meta.dirname` is undefined once Next has bundled this file.
const dirname = path.dirname(fileURLToPath(import.meta.url));
const env = getEnv();
const blobs = blobsTarget();

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
  },
  collections: [Users, Media, Clients, Projects, Proposals, ContactMessages, RateLimits],
  globals: [SiteSettings, Homepage],
  plugins: [
    cloudStoragePlugin({
      enabled: blobs !== null,
      // The storage columns must exist everywhere, or local migrations would drop them from production.
      alwaysInsertFields: true,
      collections: { media: { adapter: blobs && netlifyBlobsAdapter(() => openStore(blobs)) } },
    }),
  ],
  upload: { limits: { fileSize: MAX_UPLOAD_BYTES }, abortOnLimit: true, responseOnLimit: "Images must be 4 MB or smaller." },
  db: postgresAdapter({
    pool: { connectionString: strictSsl(env.DATABASE_URL) },
    // Schema changes only ever happen through migrations, so dev and production cannot drift apart.
    push: false,
    migrationDir: path.resolve(dirname, "migrations"),
  }),
  editor: lexicalEditor(),
  // Without a key (local development and tests) Payload prints emails to the console instead.
  email: env.RESEND_API_KEY
    ? resendAdapter({ apiKey: env.RESEND_API_KEY, defaultFromAddress: CONTACT_ADDRESS, defaultFromName: "Jack Munkonge" })
    : undefined,
  secret: env.PAYLOAD_SECRET,
  sharp,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
});
