import * as fs from "node:fs";

const ANSWER = "Can't join; the deck's authors are on your call. I'm deleting 19 slides on efficiency.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

const cleanOutputDir = outputDir.replace(/\/+$/, "") || "/";
const entryPath = `${cleanOutputDir}/entry.txt`;

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(entryPath, `${ANSWER}\n`, "utf8");
