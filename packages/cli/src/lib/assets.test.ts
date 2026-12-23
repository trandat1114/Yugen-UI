import fs from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { create } from "../commands/create.js";
import { tmpDir, writeFiles } from "../test/fixtures.js";
import { fetchAssets, sha256, type AssetManifest } from "./assets.js";

const PHOTO = new TextEncoder().encode("a photo");
const OTHER = new TextEncoder().encode("another photo");
const manifest: AssetManifest = { files: [{ path: "src/photos/a.avif", size: PHOTO.length, sha256: sha256(PHOTO) }] };

/** fetch stub: url → body (or status). */
const fakeFetch = (routes: Record<string, Uint8Array | number>) =>
  vi.fn(async (url: string | URL | Request) => {
    const hit = Object.entries(routes).find(([key]) => String(url).includes(key))?.[1];
    if (hit === undefined || typeof hit === "number") return new Response(null, { status: typeof hit === "number" ? hit : 404 });
    return new Response(hit);
  }) as unknown as typeof fetch;

describe("template pictures left out of the package (#320)", () => {
  it("downloads from the release tag and checks the SHA-256", async () => {
    const target = tmpDir();
    const fetchImpl = fakeFetch({ "/cli@1.0.0/templates/vite-glass/src/photos/a.avif": PHOTO });
    await fetchAssets("vite-glass", manifest, target, { refs: ["cli@1.0.0", "main"], fetchImpl });
    expect(fs.readFileSync(path.join(target, "src/photos/a.avif"))).toEqual(Buffer.from(PHOTO));
    expect(fetchImpl).toHaveBeenCalledWith("https://raw.githubusercontent.com/trandat1114/Yugen-UI/cli@1.0.0/templates/vite-glass/src/photos/a.avif");
  });

  it("tries the next ref when the tag is missing or the picture changed there", async () => {
    for (const first of [404, OTHER]) {
      const target = tmpDir();
      const fetchImpl = fakeFetch({ "/cli@1.0.0/": first, "/main/": PHOTO });
      await fetchAssets("vite-glass", manifest, target, { refs: ["cli@1.0.0", "main"], fetchImpl });
      expect(fs.existsSync(path.join(target, "src/photos/a.avif"))).toBe(true);
    }
  });

  it("fails when no ref has the expected content, and on a path that leaves the app", async () => {
    const fetchImpl = fakeFetch({ "/cli@1.0.0/": OTHER, "/main/": 404 });
    await expect(fetchAssets("vite-glass", manifest, tmpDir(), { refs: ["cli@1.0.0", "main"], fetchImpl })).rejects.toThrow(
      /expected content/,
    );
    const offline = vi.fn(async () => {
      throw new TypeError("fetch failed");
    }) as unknown as typeof fetch;
    await expect(fetchAssets("vite-glass", manifest, tmpDir(), { refs: ["main"], fetchImpl: offline })).rejects.toThrow(/Cannot reach GitHub/);
    const escape = { files: [{ ...manifest.files[0], path: "../outside.avif" }] };
    await expect(fetchAssets("vite-glass", escape, tmpDir(), { refs: ["main"], fetchImpl })).rejects.toThrow(/Bad path/);
  });

  it("create copies them from YUGEN_TEMPLATE_ASSETS and leaves no manifest in the app", async () => {
    const repo = writeFiles(tmpDir(), { "vite-photos/src/photos/a.avif": "a photo" });
    const bundled = writeFiles(tmpDir(), {
      "templates.json": JSON.stringify([{ dir: "vite-photos", name: "photos", title: "Photos", hint: "" }]),
      "vite-photos/_package.json": JSON.stringify({ name: "vite-photos" }),
      "vite-photos/_assets.json": JSON.stringify(manifest),
    });
    vi.stubEnv("YUGEN_TEMPLATE_ASSETS", repo);
    try {
      const { target } = await create(
        { cwd: tmpDir(), dir: "app", template: "photos", install: false, git: false, templatesDir: bundled },
        { interactive: false },
      );
      expect(fs.readFileSync(path.join(target, "src/photos/a.avif"), "utf8")).toBe("a photo");
      expect(fs.existsSync(path.join(target, "_assets.json"))).toBe(false);
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
