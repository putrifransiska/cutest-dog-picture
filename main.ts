// Entry for make.fun "Cutest Dog Picture Showdown".
// The picture is shipped in this repository as entry.png; the program writes it
// to /output/entry.png as the harness requires.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.png");
copyFileSync(source, target);
process.stdout.write(`wrote ${target} (${statSync(target).size} bytes)\n`);
