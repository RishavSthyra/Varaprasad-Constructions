import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.resolve(
  process.argv[2] || path.join(root, "../varaprasad_website_files"),
);
const manifest = JSON.parse(
  await fs.readFile(path.join(root, "scripts/source-checksums.json"), "utf8"),
);
let assets = 0;
for (const [file, expected] of Object.entries(manifest)) {
  const digest = createHash("sha256")
    .update(await fs.readFile(path.join(source, file)))
    .digest("hex");
  assert.equal(digest, expected, `Original source changed: ${file}`);
  if (/^(assets|css|font)\//.test(file)) {
    const copy = createHash("sha256")
      .update(await fs.readFile(path.join(root, "public", file)))
      .digest("hex");
    assert.equal(copy, expected, `Migrated asset changed: ${file}`);
    assets++;
  }
}
console.log(
  `Original ${Object.keys(manifest).length} files unchanged; ${assets} public assets match byte-for-byte.`,
);
