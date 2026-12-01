import { mkdirSync, writeFileSync } from "node:fs";

// One Pack, One Seriously Upgraded Bowl — u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
// A single hand-written instant-noodle recipe (996 characters), written
// deterministically to /output/entry.txt. No randomness, no clock, no I/O
// beyond the output file, so every run produces byte-identical text.
const RECIPE = `Brown-Butter Miso Noodles.

BROTH: 1 tbsp white miso, 1 tbsp butter, 2 sliced garlic cloves, 1 tsp chilli crisp, 1 tsp lime juice, half the seasoning sachet. PROTEIN: 100 g chicken thigh, sliced. VEG: 60 g cabbage, 1 spring onion. EGG: 1 large egg. TOP: 1 tsp sesame seeds.

1. Melt butter on medium heat, 1 min. Fry garlic 60 sec, stir in miso and chilli crisp 30 sec. Set aside.
2. Boil 500 ml water; cook noodles 2 min 30 sec, drain.
3. Boil 350 ml water with the sachet, add chicken, simmer 3 min on low; add cabbage last 1 min.
4. Soft-boil the egg 6 min 30 sec, peel, halve.
5. Off heat, stir miso butter into the broth, add lime, pour over noodles. Top with egg, spring onion, sesame.

VARIATIONS: (1) Veggie: use 100 g pan-fried tofu and mushrooms instead of chicken. (2) Spicy peanut: swap miso butter for 1 tbsp peanut butter, more chilli crisp.

TIPS: (1) Cook noodles apart so starch never clouds the broth. (2) Pour broth over noodles last. (3) Eat at once; noodles soften in 5 min.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
