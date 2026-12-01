import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePng = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destPng = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePng, destPng);

const { statSync } = await import("node:fs");
console.log(`entry.png copied: ${statSync(destPng).size} bytes -> ${destPng}`);
