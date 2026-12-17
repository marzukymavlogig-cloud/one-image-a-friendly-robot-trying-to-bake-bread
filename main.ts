// One Image: A Friendly Robot Trying to Bake Bread
// Entry program: copies the bundled entry.png to the output directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const source: string = fileURLToPath(new URL("./entry.png", import.meta.url));
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
const destination: string = join(outputDir, "entry.png");
copyFileSync(source, destination);
console.log(`Wrote ${destination}`);
