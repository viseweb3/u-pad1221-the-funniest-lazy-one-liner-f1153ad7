import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'm so lazy I ordered delivery from downstairs, then tipped the driver extra to bring the bag to the couch — the front door felt like a commute.";

// Gate: 1-200 characters of UTF-8 text.
if (entry.length < 1 || entry.length > 200) throw new Error("entry outside gate");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
