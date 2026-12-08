// Boost bounty entry program.
// Reads POSTS.json and copies it to the output directory.
// Standard library only, no network, deterministic output.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const src = new URL("./POSTS.json", import.meta.url);
const posts = JSON.parse(readFileSync(src, "utf8"));
const list: unknown = posts?.posts;
if (!Array.isArray(list) || list.length !== 4 || !list.every((u) => typeof u === "string" && /^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(u))) {
  throw new Error('POSTS.json must hold exactly 4 X post URLs under "posts"');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "POSTS.json"));
console.log(`POSTS.json copied to output (${list.length} posts)`);
