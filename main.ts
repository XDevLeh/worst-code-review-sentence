import { writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const ENTRY =
  "I fixed your failing test by updating the expected value, so it should be green now.";

writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", { encoding: "utf8" });
