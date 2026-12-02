import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Last Words at 1 Percent: the funniest last words a phone says
// as its battery hits 1%, in a single line under 200 characters.
// The joke is the phone's own confession, not a plea for the charger:
// it counted every unlock and kept the receipts.
const entry =
  "1% left, so here it is: I counted 47,000 unlocks and not once did you open me to call your mother. Tell the charger it wins. Goodbye.";

// No trailing newline: the gate counts every character, and the
// farewell has to fit in one line with nothing extra attached.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
