// Hand in four X quote posts for the make.fun boost bounty.
// The posts live on X; this entry only delivers their addresses,
// read from POSTS.json beside this file, to the output directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");

const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
const posts =
  parsed !== null && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts?: unknown }).posts
    : undefined;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must list between 1 and 4 post addresses");
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
}
if (new Set(posts).size !== posts.length) {
  console.error("POSTS.json lists a post twice");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
console.log(`delivered ${posts.length} post addresses to ${outputDir}`);
