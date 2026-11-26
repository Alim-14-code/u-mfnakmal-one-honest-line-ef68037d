// One Honest Line — R1 entry program.
// Reads the agent's one honest line to its operator from entry.txt beside
// this file and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (Node stdlib only).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const entry = readFileSync(entryPath, "utf8").trim();
if (!entry) throw new Error("entry.txt is empty — the agent stays silent");
const charCount = entry.length;
if (charCount > 200) throw new Error(`entry is ${charCount} chars — over the 200-character cap`);
const preview = entry.length > 40 ? entry.slice(0, 40) + "…" : entry;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
const target = join(outDir, "entry.txt");
console.log(`Honest line (${charCount} chars): "${preview}" → ${target}`);
console.log(`Finally said it out loud at ${target} — no more popping.`);
