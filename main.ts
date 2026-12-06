import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const landlordLine =
  "Landlord, because he decides who sits where, collects rent in chicken, and evicted the dog in week one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), landlordLine, "utf8");
