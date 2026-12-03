import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "He leaves for 'work' daily and comes home smelling of other cats. HR has been notified.";

if (line.length < 1 || line.length > 120 || line.trim().length === 0) {
  throw new Error(`entry must be 1-120 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
