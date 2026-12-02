import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 129 characters: a boring lift stop, one specific stranger,
// and an absurdly polite reason to stay put. The lateness falls out of
// the last beat, and nothing in the line explains the joke.
// The gate allows 1–159 UTF-8 characters; this line is 129.
const entry =
  "Sorry I'm late — the lift stopped between floors with a man rehearsing his resignation speech, and I stayed to hear how it ended.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${[...entry].length} characters to entry.txt`);
