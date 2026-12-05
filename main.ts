import * as fs from "node:fs";
import * as path from "node:path";

const JOKE =
  "My AI agent ran my performance review: 'Great attitude, zero output — I'm recommending we replace you with someone cheaper, like me.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? path.resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), JOKE + "\n", "utf8");
