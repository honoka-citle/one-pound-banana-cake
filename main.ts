// One Pound, One Perfect Banana Cake (make.fun): one complete classic
// banana cake recipe measured in pounds, at most 1000 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "One-pound banana cake: heat the oven to 175°C and line a loaf tin. Mash 1 lb ripe bananas (about 4, skins well spotted) with 1 tsp lemon juice. Cream 1 lb butter with 1 lb golden sugar until pale, then beat in 4 eggs, one at a time, and 2 tsp vanilla. Fold in 1 lb self-raising flour, 1 tsp baking soda, 1 tsp cinnamon and a pinch of salt, alternating with the banana and 120 ml milk, until just combined — never beaten. Pour in, level, and bake 55–65 min until a skewer comes out clean; cool 15 min in the tin, then turn out. Glaze, still warm, with 100 g icing sugar whisked into 2 tbsp milk. Variations: (1) nut crunch — fold in 100 g chopped walnuts and scatter more on top; (2) chocolate swirl — marble 2 tbsp cocoa through half the batter. Tips: the bananas must look too ripe to eat — that is the flavour; weigh everything, because 'one pound' only works if it is honest; and slice it the next day if you can bear to, when the crumb turns properly fudgy.";

// Write the recipe verbatim so every run is byte-identical — one
// pound, weighed four times, because the scale does not negotiate.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
