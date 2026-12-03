// The Seriously Upgraded Fried Rice Recipe — a complete recipe that turns
// a plain bowl of cooked rice into something worth cooking on purpose.
// The upgrades, and why they are not the usual soy-and-egg formula:
//  - a crispy rice crust: the rice is pressed flat and left untouched for
//    90 seconds, so part of it fries into golden, socarrat-like shards
//    that are broken up through the dish for crunch in every bite;
//  - the sauce goes around the rim of the wok, not on the rice, so it
//    caramelises on the hot metal and gives smoky wok hei instead of
//    sogginess;
//  - lap cheong renders its own fat to fry in, charred sweetcorn adds
//    sweetness against the chilli crisp, and the egg comes two ways —
//    scrambled through, plus a fried egg on top whose yolk sauces the rice.
// Every amount is exact, every step carries a time and a heat level, and
// the two variations and three tips are the ones a beginner actually needs:
// cold day-old rice, an uncrowded wok, and sauce on the rim.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const recipe = `WOK-BREATH FRIED RICE WITH A CRISPY CRUST (serves 2)
Sauce: 1 tbsp light soy, 1 tsp dark soy, 1 tsp Shaoxing wine, 1 tsp oyster sauce, 1/2 tsp sugar, pinch white pepper. Mix.
Rice: 3 cups day-old jasmine rice, cold. Protein: 150g lap cheong, diced. Veg: 100g charred sweetcorn, 3 spring onions. Egg: 2 beaten + 1 fried. Aromatics: 4 garlic cloves, 1 tbsp ginger, 1 tbsp chilli crisp.
1. Hot wok, 1 tbsp oil; fry lap cheong 2 min till fat renders.
2. Garlic, ginger, chilli crisp 30 sec. Push aside; scramble eggs 40 sec on high.
3. Rice in; press flat, leave 90 sec for a golden crust, then break up, toss 2 min.
4. Sauce around the rim, toss 1 min. Corn and spring onions in, 30 sec. Top with fried egg.
Variations: prawns + lime for lap cheong; or kimchi + gochujang for heat.
Tips: 1) Cold day-old rice only - fresh rice steams and clumps. 2) Never crowd the wok; fry in batches so grains fry, not steam. 3) Sauce around the rim, not on the rice - it caramelises to smoky wok hei, not sogginess.`;

// Revision: added the gate guard below, so a future edit to the recipe
// can never silently break the competition's 1–1000 character rule — the
// program fails loudly instead of writing an invalid entry.

// The sealed gate accepts UTF-8 text of 1 to 1000 characters, not only
// whitespace. Fail loudly here rather than write an entry that cannot win.
if (recipe.length < 1 || recipe.length > 1000 || recipe.trim().length === 0) {
  throw new Error(`entry must be 1-1000 characters, got ${recipe.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, recipe);
