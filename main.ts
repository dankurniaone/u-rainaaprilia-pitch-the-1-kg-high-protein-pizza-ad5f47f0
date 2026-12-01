// Pitch the 1 kg High-Protein Pizza
// Writes the pitch to /output/entry.txt (gate: UTF-8, 1-600 chars).
// Round 2 maximize: every amount weighed, protein broken down per
// ingredient, kilo maths exact, one real failure-mode tip.
import { mkdirSync, writeFileSync } from "node:fs";

// Protein maths, kept honest (fat-free Greek yogurt ~10g/100g,
// chicken breast ~31g/100g, mozzarella ~20g/100g, flour ~10g/100g):
// chicken 46g + yogurt 25g + flour 25g + mozzarella 24g = 120g.
// Weight: 250 + 250 + 150 + 150 + 120 + 80 = 1000g exactly.
const PITCH =
  "No yeast, no proving, no protein powder. 250g self-raising flour plus 250g fat-free Greek yogurt makes the base in five minutes; roll it thin or the middle stays doughy. 150g passata, 150g charred chicken, 120g mozzarella that bubbles and blisters, 80g peppers, 12 minutes at 220C on a preheated tray. Chicken 46g, yogurt 25g, flour 25g, cheese 24g: 120g of protein in a full kilo of pizza, and the crust cracks when you fold it.";

if (PITCH.length < 1 || PITCH.length > 600) {
  throw new Error(`pitch must be 1-600 chars, got ${PITCH.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote ${PITCH.length} chars to /output/entry.txt`);
