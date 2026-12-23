#!/usr/bin/env node
/**
 * Kiểm tra loại bump của các changeset trong .changeset/ theo quy tắc cho từng số (docs › Versioning; CONTRIBUTING ›
 * Changeset). Chạy trong CI (`npm run check:changesets`).
 *
 *   - `major` chỉ từ 1.0. Trước 1.0, thay đổi phá vỡ là `minor`, tóm tắt mở đầu bằng "**Breaking:**"; `major` lúc đó
 *     là bản phát hành 1.0.0 (gỡ các API 0.x đã deprecate) và tóm tắt nhắc tới 1.0.
 *   - `major` mở đầu bằng "**Breaking:**"; `patch` thì không bao giờ.
 *   - Tóm tắt mở đầu bằng "Fix" là `patch`; "New" (component, prop, token… mới) là `minor`.
 *   - PR vào `main` hoặc `release/*` chỉ mang `patch` — minor và major đi qua `next`. PR `next → main` được miễn.
 *   - Khi chạy trên PR, chỉ kiểm tra changeset được sửa trong PR; không quét lại các changeset đang chờ từ PR khác.
 *
 *   node scripts/check-changesets.mjs [--base main]   # mặc định: GITHUB_BASE_REF (chỉ có khi CI chạy cho PR)
 */
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, ".changeset");
const { name, version } = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const stable = Number(version.split(".")[0]) >= 1;

const args = process.argv.slice(2);
const base = args.includes("--base") ? args[args.indexOf("--base") + 1] : (process.env.GITHUB_BASE_REF ?? "");
const head = process.env.GITHUB_HEAD_REF ?? "";
const patchOnly = (base === "main" || base.startsWith("release/")) && head !== "next";

/** Bump của gói `name` và tóm tắt trong một file changeset, hoặc undefined nếu file không đổi gói này. */
export function parseChangeset(source) {
  const m = source.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return undefined;
  const bump = m[1].match(new RegExp(`^\\s*["']?${name.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}["']?\\s*:\\s*(major|minor|patch)\\s*$`, "m"))?.[1];
  return bump ? { bump, summary: m[2].trim() } : undefined;
}

/** Lỗi của một changeset theo các quy tắc ở đầu file. */
export function changesetErrors({ bump, summary }, { stable, patchOnly }) {
  const errors = [];
  const breaking = /^\*\*Breaking:?\*\*/i.test(summary);
  if (bump === "major" && !stable && !/\b1\.0\b/.test(summary))
    errors.push('`major` chỉ dùng từ 1.0. Trước 1.0, thay đổi phá vỡ là `minor`, tóm tắt mở đầu bằng "**Breaking:**".');
  if (bump === "major" && !breaking) errors.push('`major` cần tóm tắt mở đầu bằng "**Breaking:**" kèm cách chuyển đổi.');
  if (bump === "patch" && breaking) errors.push("thay đổi phá vỡ không bao giờ là `patch`.");
  if (bump !== "patch" && /^Fix(es|ed)?\b/.test(summary))
    errors.push("sửa lỗi là `patch`. Bản minor chỉ tăng khi có API mới, để số phiên bản không tăng vì sửa lỗi.");
  if (bump === "patch" && /^New\b/.test(summary)) errors.push("API mới (component, prop, token…) là `minor`.");
  if (patchOnly && bump !== "patch") errors.push(`PR vào main hoặc release/* chỉ mang \`patch\`. \`${bump}\` đi qua next.`);
  return errors;
}

/** Chỉ giữ changeset thuộc diff hiện tại; PR bot không bị chặn bởi backlog của release khác. */
export function changedChangesetFiles(files, changedPaths) {
  if (!changedPaths) return files;
  const changed = new Set(changedPaths);
  return files.filter((file) => changed.has(`.changeset/${file}`));
}

const changedPathsFromPr = () => {
  try {
    return execFileSync("git", ["diff", "--name-only", "HEAD^1", "HEAD"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    })
      .split(/\r?\n/)
      .map((file) => file.trim())
      .filter(Boolean);
  } catch {
    // Không bỏ qua validation nếu checkout không có merge parent; quét toàn bộ như trước.
    return undefined;
  }
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "README.md") : [];
  const filesToCheck = process.env.GITHUB_BASE_REF ? changedChangesetFiles(files, changedPathsFromPr()) : files;
  const errors = [];
  for (const file of filesToCheck) {
    const changeset = parseChangeset(fs.readFileSync(path.join(dir, file), "utf8"));
    if (!changeset) continue;
    for (const e of changesetErrors(changeset, { stable, patchOnly })) errors.push(`.changeset/${file} (${changeset.bump}): ${e}`);
  }
  if (errors.length) {
    for (const e of errors) console.error(`check-changesets: LỖI — ${e}`);
    console.error("check-changesets: xem docs › Versioning › Quy tắc cho từng số và CONTRIBUTING › Changeset.");
    process.exit(1);
  }
  console.log(`check-changesets: OK — ${filesToCheck.length} changeset${base ? `, PR vào ${base}` : ""}.`);
}
