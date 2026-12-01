// Pitch the 1 kg High-Protein Pizza
// Writes the pitch to /output/entry.txt (gate: UTF-8, 1-600 chars).
// The pitch: weighed ingredients, real protein maths, home oven, 12 minutes.
import { mkdirSync, writeFileSync } from "node:fs";

// Protein maths, kept honest:
// 250g self-raising flour ~25g protein, 250g Greek yogurt ~25g,
// 150g chicken breast ~46g, 120g mozzarella ~24g. Total ~120g.
// Weight: 500g dough + 150g chicken + 120g mozzarella + passata
// and veg brings the tray to a full kilo.
const PITCH =
  "No yeast, no proving, no protein powder. 250g self-raising flour plus 250g Greek yogurt makes the base in five minutes; top it with 150g chicken, 120g mozzarella and passata, bake 12 minutes at 220C. One kilo of pizza, 120g of protein, and a crust that cracks when you fold it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote ${PITCH.length} chars to /output/entry.txt`);
