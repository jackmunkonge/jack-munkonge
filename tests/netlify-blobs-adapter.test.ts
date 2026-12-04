import { getStore } from "@netlify/blobs";
import { BlobsServer } from "@netlify/blobs/server";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { netlifyBlobsAdapter } from "@/lib/netlify-blobs-adapter";

let server: BlobsServer;
let directory: string;
let port: number;

beforeAll(async () => {
  directory = await mkdtemp(path.join(tmpdir(), "blobs-"));
  server = new BlobsServer({ directory, token: "token" });
  ({ port } = await server.start());
});
afterAll(async () => {
  await server.stop();
  await rm(directory, { recursive: true, force: true });
});

const open = () => getStore({ name: "media", siteID: "site", token: "token", apiURL: `http://localhost:${port}` });
const adapter = () => netlifyBlobsAdapter(open)({ collection: { slug: "media", fields: [], upload: true } });

const serve = (filename: string, headers?: Record<string, string>) =>
  adapter().staticHandler({ headers: new Headers(headers) } as never, {
    doc: { id: 1 },
    params: { collection: "media", filename },
  });

const upload = (filename: string, mimeType: string, body: string) =>
  adapter().handleUpload({
    storageFilePath: filename,
    file: { buffer: Buffer.from(body), filename, filesize: body.length, mimeType },
  } as never);

describe("netlifyBlobsAdapter", () => {
  it("stores, serves, revalidates and deletes a file", async () => {
    await upload("a.webp", "image/webp", "bytes");
    const response = await serve("a.webp");
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("image/webp");
    expect(await response.text()).toBe("bytes");

    const etag = response.headers.get("etag")!;
    expect((await serve("a.webp", { "if-none-match": etag })).status).toBe(304);

    await adapter().handleDelete({ storageFilePath: "a.webp" } as never);
    expect((await serve("a.webp")).status).toBe(404);
  });
  it("sandboxes SVGs", async () => {
    await upload("logo.svg", "image/svg+xml", "<svg/>");
    expect((await serve("logo.svg")).headers.get("content-security-policy")).toContain("sandbox");
  });
});
