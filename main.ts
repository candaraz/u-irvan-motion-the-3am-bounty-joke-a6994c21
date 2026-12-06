import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "At 3am my agent won its first bounty, then billed me for the overtime.";

writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
