import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "He leaves for 'work' daily and comes home smelling of other cats. HR has been notified.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
