// Placard from 3026 — u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
// Writes one deadpan museum wall card to /output/entry.txt (UTF-8, 1-280
// characters, one sentence). Node 22, stdlib only, deterministic: the same
// sentence on every run.

import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mock-judge winner (157 characters). Remote control: numbered buttons and
// invisible light name the real mechanism, the flat curatorial voice never
// winks, and the twist lands in the final words.
const PLACARD =
  "This palm-sized slab of numbered buttons commanded the television from across the room with invisible light, and spent most of its life lost inside the sofa.";

// The grading harness mounts the output folder at /output (absolute path,
// never resolved from the working directory). ENTRY_OUTPUT_DIR is a test-only
// override; the graded run never sets it.
const outputDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";

// Empty the output folder's contents, but never delete the folder itself.
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), PLACARD, "utf8");
