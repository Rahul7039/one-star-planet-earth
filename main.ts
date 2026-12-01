import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The competition gate: /output/entry.txt must be UTF-8 text of 1 to 159
// characters, not only white space.
const GATE_MAX_CHARS = 159;

const LINE =
  "One star. The air is free, the water is free, the sunlight is free — and somehow I still can't afford to live here.";

// Fail loudly rather than ever ship a line the gate would refuse.
if (LINE.length < 1 || LINE.length > GATE_MAX_CHARS || !LINE.trim()) {
  throw new Error(
    `review line is ${LINE.length} characters; the gate allows 1 to ${GATE_MAX_CHARS}`,
  );
}

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
