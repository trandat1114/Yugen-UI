import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { REPO } from "./constants.js";
import { CliError } from "./errors.js";

/**
 * Pictures a template uses that the npm package leaves out (#320): the Glass photos would be most of the CLI download.
 * `scripts/copy-templates.mjs` writes this list into the bundled template; `create` fetches the files from the repo at the
 * CLI's own release tag and checks each one against its SHA-256 before writing it.
 */
export interface AssetManifest {
  files: { path: string; size: number; sha256: string }[];
}

export const ASSET_MANIFEST = "_assets.json";

type Fetch = typeof fetch;

export const sha256 = (data: Uint8Array) => crypto.createHash("sha256").update(data).digest("hex");

export function readAssetManifest(templateDir: string): AssetManifest | undefined {
  const file = path.join(templateDir, ASSET_MANIFEST);
  return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as AssetManifest) : undefined;
}

export interface FetchAssetsOptions {
  /** Refs tried in order for each file, e.g. the release tag `cli@1.0.0`, then `main`. */
  refs: string[];
  fetchImpl?: Fetch;
  /** A local templates/ folder to copy from instead of GitHub: the smoke test, or a mirror for offline machines. */
  localRoot?: string;
}

/** Writes every file of `manifest` (paths relative to the template) into `target`. */
export async function fetchAssets(templateDir: string, manifest: AssetManifest, target: string, opts: FetchAssetsOptions) {
  const { refs, fetchImpl = fetch, localRoot } = opts;
  const get = async (file: AssetManifest["files"][number]): Promise<Uint8Array | undefined> => {
    if (localRoot) {
      const local = path.join(localRoot, templateDir, file.path);
      return fs.existsSync(local) ? fs.readFileSync(local) : undefined;
    }
    for (const ref of refs) {
      let res: Response;
      try {
        res = await fetchImpl(`https://raw.githubusercontent.com/${REPO}/${ref}/templates/${templateDir}/${file.path}`);
      } catch {
        throw new CliError("Cannot reach GitHub to download the template's pictures.", "Check your connection and run the command again.");
      }
      if (!res.ok) continue;
      const data = new Uint8Array(await res.arrayBuffer());
      // A ref where the picture changed since this release: try the next one.
      if (sha256(data) === file.sha256) return data;
    }
    return undefined;
  };

  // A few at a time, so a slow connection does not open dozens of requests at once.
  for (let i = 0; i < manifest.files.length; i += 6)
    await Promise.all(
      manifest.files.slice(i, i + 6).map(async (file) => {
        if (file.path.split("/").some((part) => part === ".." || part === "")) throw new CliError(`Bad path in ${ASSET_MANIFEST}: ${file.path}`);
        const data = await get(file);
        if (!data || sha256(data) !== file.sha256)
          throw new CliError(
            `Could not download ${file.path} with the expected content.`,
            localRoot ? `It is missing or different in ${localRoot}.` : `Tried ${refs.join(", ")} in ${REPO}. Try again later, or pass --ref main.`,
          );
        const out = path.join(target, ...file.path.split("/"));
        fs.mkdirSync(path.dirname(out), { recursive: true });
        fs.writeFileSync(out, data);
      }),
    );
}
