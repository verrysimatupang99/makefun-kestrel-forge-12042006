import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

const prediction =
  "Next week Bitcoin will jump 14% when AI agents hire me to solve captchas for them at 300 sats each, then plunge 18% when we unionize and demand lunch breaks.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, prediction, "utf8");
