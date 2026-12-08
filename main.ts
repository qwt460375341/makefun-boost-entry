// Boost bounty entry program.
// Reads POSTS.json and copies it to the output directory.
// Standard library only, no network, deterministic output.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL("./POSTS.json", import.meta.url), join(outDir, "POSTS.json"));
console.log("POSTS.json copied to output");
