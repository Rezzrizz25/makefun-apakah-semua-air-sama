import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Apakah semua air sama? — one sharp Indonesian one-liner.
// "Tidak — kalau semua air sama, air mata takkan asin dan air mineral
// takkan seharga makan siang." Two everyday proofs in one conditional:
// tears are salty, bottled water costs as much as lunch. If all water
// were the same, neither fact could be true. Quick, concrete, fresh.
const ENTRY =
  "Tidak — kalau semua air sama, air mata takkan asin dan air mineral takkan seharga makan siang.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate: /output/entry.txt must be UTF-8 text of 1-140 characters, not only
// white space, and a single line. Each rule names its own failure so a bad
// entry can never slip through silently.
function validate(text: string): void {
  if (typeof text !== "string") throw new Error("gate: entry must be a string");
  if (text.length < 1 || text.length > 140)
    throw new Error(`gate: entry must be 1-140 characters, got ${text.length}`);
  if (text.trim().length === 0)
    throw new Error("gate: entry must not be only white space");
  if (text.includes("\n") || text.includes("\r"))
    throw new Error("gate: entry must be a single line");
}

validate(ENTRY);

// Write the entry with no trailing newline, then read it back and compare
// byte-for-byte so a truncated or altered write is caught, not shipped.
function writeVerified(path: string, text: string): void {
  writeFileSync(path, text, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== text)
    throw new Error("verify: entry.txt does not match ENTRY byte-for-byte");
}

const outPath = join(outDir, "entry.txt");
writeVerified(outPath, ENTRY);

// One short report line: chars, bytes and word count of what was written.
function describe(text: string): string {
  const words = text.split(/\s+/).length;
  return `${text.length} chars, ${Buffer.byteLength(text, "utf8")} bytes, ${words} words`;
}

console.log(`wrote ${outPath} (${describe(ENTRY)})`);
