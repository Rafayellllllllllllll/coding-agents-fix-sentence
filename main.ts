// Writes one system-prompt sentence that fixes coding-agent failure modes (claiming done without proof, inventing APIs) to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Before saying a task is done, run the command that proves it and quote the output; if you did not run it, say it is unverified. Do not invent APIs: use only ones in the code or docs.");
