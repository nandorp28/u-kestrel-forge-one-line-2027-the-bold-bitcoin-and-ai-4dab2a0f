import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, 2027: The Bold Bitcoin and AI Call.
// The shipped line: one bold, checkable 2027 prediction naming Bitcoin,
// AI and 2027 together. It commits to a price ($250,000) and a threshold
// ($100,000) a reader in 2027 can check, makes AI agents the marginal
// buyer, and lands the sting in the final clause — Wall Street watching
// from the sidelines. It won the 3-candidate duel round: it beats the
// machine-payments line on falsifiability (a price checks in one glance)
// and the quantum-wallet line on boldness (2x the all-time high).
const LINE =
  "Bitcoin hits $250,000 in 2027 when AI agents buy every dip below $100,000, and Wall Street calls it a bubble from the sidelines.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer requires entry.txt to be UTF-8 text of
// 1 to 180 characters, not only white space. Refuse to write an entry
// that cannot pass rather than shipping a silently invalid one.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry is ${LINE.length} chars; gate requires 1-180`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
