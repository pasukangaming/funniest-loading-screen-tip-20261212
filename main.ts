// Funniest Loading Screen Tip for Real Life Wins — make.fun entry.
// Writes exactly one loading-screen tip for everyday adult life to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output/entry.txt,
// then ./entry.txt for local runs). Node stdlib only, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const TIP =
  "Tip: Take the trash to the curb tonight, or tomorrow you will chase the truck in slippers, waving like it owes you money.";

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir && dir.trim().length > 0) {
    return join(dir, "entry.txt");
  }
  return "/output/entry.txt";
}

function validate(tip: string): void {
  if (tip.trim().length === 0) {
    throw new Error("tip must not be only whitespace");
  }
  if (tip.includes("\n") || tip.includes("\r")) {
    throw new Error("tip must be a single line");
  }
  const chars = [...tip].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`tip must be 1-160 characters, got ${chars}`);
  }
  const words = tip.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`tip must be at most 25 words, got ${words}`);
  }
  if (tip !== tip.trim()) {
    throw new Error("tip must not have leading or trailing whitespace");
  }
  // Single sentence: exactly one terminal punctuation mark, at the end.
  const terminators = tip.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(tip)) {
    throw new Error("tip must be a single sentence ending in . ! or ?");
  }
  // The gate counts characters; also keep the UTF-8 byte length sane so
  // the file can never balloon past the limit through multibyte text.
  const bytes = Buffer.byteLength(tip, "utf8");
  if (bytes > 640) {
    throw new Error(`tip byte length implausible for gate, got ${bytes}`);
  }
}

function writeTip(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, TIP, "utf8");
}

function main(): void {
  validate(TIP);
  const primary = outputPath();
  try {
    writeTip(primary);
  } catch {
    // Grader path is primary; only fall back locally if it is unwritable.
    writeTip(join(process.cwd(), "entry.txt"));
    return;
  }
  const back = readFileSync(primary);
  const expected = Buffer.from(TIP, "utf8");
  if (!back.equals(expected)) {
    throw new Error(
      `read-back mismatch: wrote ${expected.length} bytes, read ${back.length}`,
    );
  }
}

main();
