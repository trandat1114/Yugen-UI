#!/usr/bin/env node
/**
 * Chép templates/ ở gốc repo vào packages/cli/templates/ để đóng gói cùng CLI (`yugen create` chạy offline).
 * npm bỏ mọi file .gitignore khi publish → đổi tên thành _gitignore, `yugen create` đổi lại khi chép ra.
 * package.json của template → _package.json: máy quét (Socket…) đọc package.json lồng trong gói như manifest và tính
 * cây phụ thuộc của mọi template vào CLI (#381).
 * Ảnh (avif, webp, png, jpg, gif) không vào gói (#320): ảnh của Glass chiếm gần hết dung lượng CLI. Thay vào đó mỗi
 * template có _assets.json (đường dẫn, kích thước, SHA-256); `yugen create` tải ảnh từ tag cli@<phiên bản> của repo.
 *
 *   node scripts/copy-templates.mjs     # chạy trong `npm run build` / prepack
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const from = path.resolve(here, "../../../templates");
const to = path.resolve(here, "../templates");

const manifest = JSON.parse(fs.readFileSync(path.join(from, "templates.json"), "utf8"));
const PICTURE = /\.(avif|webp|png|jpe?g|gif)$/i;
fs.rmSync(to, { recursive: true, force: true });
fs.mkdirSync(to, { recursive: true });

let left = 0;
for (const { dir } of manifest) {
  const pictures = [];
  fs.cpSync(path.join(from, dir), path.join(to, dir), {
    recursive: true,
    filter: (src) => {
      if (/[\\/](node_modules|dist)([\\/]|$)/.test(path.relative(from, src))) return false;
      if (!PICTURE.test(src) || !fs.statSync(src).isFile()) return true;
      const data = fs.readFileSync(src);
      pictures.push({
        path: path.relative(path.join(from, dir), src).split(path.sep).join("/"),
        size: data.length,
        sha256: crypto.createHash("sha256").update(data).digest("hex"),
      });
      return false;
    },
  });
  if (pictures.length) {
    pictures.sort((a, b) => a.path.localeCompare(b.path));
    fs.writeFileSync(path.join(to, dir, "_assets.json"), JSON.stringify({ files: pictures }, null, 2) + "\n");
    left += pictures.reduce((sum, p) => sum + p.size, 0);
  }
}
for (const file of fs.readdirSync(to, { recursive: true }).map(String)) {
  const renamed = { ".gitignore": "_gitignore", "package.json": "_package.json" }[path.basename(file)];
  if (renamed) fs.renameSync(path.join(to, file), path.join(to, path.dirname(file), renamed));
}
fs.copyFileSync(path.join(from, "templates.json"), path.join(to, "templates.json"));
console.log(
  `copy-templates: ${manifest.map((t) => t.dir).join(", ")} → packages/cli/templates/` +
    (left ? ` (${(left / 1e6).toFixed(1)} MB of pictures left out, fetched by create)` : ""),
);
