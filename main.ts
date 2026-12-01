import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch =
  "Corpse Ladder: die mid-leap so your body becomes a platform, respawn and climb your corpses to escape, but each death raises the flood.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`pitch length must be 1-140 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("pitch must be exactly one line without newline");
  }
  if (!/^[\x20-\x7E]+$/.test(text)) {
    throw new Error("pitch must be ASCII only");
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
}

validate(pitch);

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), pitch, "utf8");
