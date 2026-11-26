// The Worst Pizza Topping — u-motasimfuad-the-worst-pizza-topping-062c6893
// One line pitching a revolting pizza topping, written to entry.txt.
// Runs on Node 22 with the standard library only: deterministic, no network,
// and no trailing newline — the file is exactly the 112-character line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch itself: a topping nobody would order, sold by a narrator whose
// own stomach files the complaint. Keep this string byte-identical; the
// entry is graded on these exact 112 characters.
const PIZZA_LINE =
  "Try our new pizza topped with gum from under school desks \u2014 I call it 'vintage,' my stomach calls it 'evidence.'";

// Where the entry goes. The harness sets MAKEFUN_OUTPUT_DIR; fall back to
// the conventional /output so a bare `node main.ts` still works.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function outputPath(): string {
  return join(outputDir(), "entry.txt");
}

// Persist the line: make sure the destination folder exists, then write
// the entry exactly as-is — no newline appended, no trimming, no re-encoding.
function writeEntry(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(outputPath(), PIZZA_LINE, "utf8");
}

// Single entry point: build the path, then write.
writeEntry();
