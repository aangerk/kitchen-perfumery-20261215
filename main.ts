// Kitchen Perfumery: an original inspired-by La Vie Est Belle recipe.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; deterministic: no network, clock or randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Sweet Hour — original kitchen perfume inspired by La Vie Est Belle's public notes, not its formula. Sweet, powdery, warm. Makes 50.0g; need 0.1g scale, dropper, glass bottle.
Base: praline 2.0g, vanilla 1.8g, tonka bean 1.1g, patchouli 0.5g
Heart: jasmine 1.3g, iris 1.0g, orange blossom 1.0g
Top: pear 0.8g, blackcurrant 0.5g
Perfumer's alcohol 40.0g (oils 10.0g + 40.0g = 50.0g)
Mix: bottle on scale, tare. Add base, heart, then top fragrance oils, taring between each; swirl 30s. Add alcohol, cap, shake 1 min.
Macerate 14 days in a dark cupboard, shaking 10s daily the first week, then rest 2 days. If cloudy, chill overnight, pour through a coffee filter into a spray bottle; label date.
Safety: patch-test one spray on inner wrist and wait 24 hours before wearing; stop if irritation occurs.
`;

const required = [
  "blackcurrant", "pear", "iris", "jasmine", "orange blossom",
  "praline", "vanilla", "patchouli", "tonka bean",
  "50.0g", "10.0g + 40.0g = 50.0g", "Macerate", "14 days", "patch-test",
];
const oils = [2.0, 1.8, 1.1, 0.5, 1.3, 1.0, 1.0, 0.8, 0.5];
const oilTotal = Math.round(oils.reduce((a, b) => a + b, 0) * 10) / 10;
if (oilTotal !== 10.0) throw new Error(`oils sum to ${oilTotal}g, not 10.0g`);
if (entry.length < 1 || entry.length > 800) {
  throw new Error(`entry is ${entry.length} characters, outside 1-800`);
}
for (const word of required) {
  if (!entry.includes(word)) throw new Error(`entry is missing: ${word}`);
}
if (!entry.trimEnd().endsWith("if irritation occurs.")) {
  throw new Error("entry must close with the patch-test safety note");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} characters)`);
