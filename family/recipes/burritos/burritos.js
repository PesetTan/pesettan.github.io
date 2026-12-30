'use strict';
const groups = [
  ["Cilantro-lime rice", [
    ["rice","1⅓ cups","260 g","cooked brown rice","For chilled rice, use within 24 hours of cooking. Do not reheat rice twice."],
    ["lime","1","1","lime","Finely grate 1 tsp (5 ml) of zest and squeeze 1 tbsp (15 ml) of juice. Cut the rest into wedges."],
    ["cilantro","¼ cup","10 g","finely chopped cilantro"],
    ["riceSalt","⅛ tsp","0.75 g","fine sea salt for unsalted rice"],
    ["riceWater","1 tbsp","15 ml","water, only for reheating cold rice"]
  ]],
  ["Spiced pinto beans", [
    ["beans","1 can (15 oz)","1 can (425 g)","no-salt-added pinto beans, rinsed and drained","About 1½ cups (250 g) after draining."],
    ["oil","2 tsp","10 ml","olive oil"],
    ["garlic","1 clove","1 clove","garlic, finely grated"],
    ["cumin","¾ tsp","3.75 ml","ground cumin"],
    ["paprika","½ tsp","2.5 ml","mild paprika"],
    ["beanSalt","¼ tsp","1.5 g","fine sea salt for the beans","Omit if the beans are already salted."],
    ["water","3 tbsp","45 ml","water for the beans"]
  ]],
  ["Roll and serve", [
    ["tortillas","4","4","large soft flour tortillas","Choose 10-inch (25 cm) tortillas so the ends tuck in."],
    ["cheddar","1 cup","113 g","freshly shredded sharp cheddar"],
    ["salsa","½ cup","120 ml","mild red salsa, for dipping"]
  ]]
];
const steps = [
  {
    name: "Prep the rice and lime",
    time: "3 min",
    text: "Start with cooked brown rice, {⅓ cup|65 g} per burrito. For lunch now, use fresh hot rice or rice chilled within 1 hour and refrigerated for less than 24 hours. <strong>For the freezer, keep the filling cold.</strong> Spread freshly cooked rice in a shallow layer and chill within 1 hour. Don’t reheat or toast freezer portions. Rinse and drain the beans. Zest and juice the lime and chop the cilantro.",
    items: ["rice","beans","lime","cilantro"],
    tools: ["Fine sieve","Zester, knife and board","Shallow tray for freezer portions"],
    portions: {"rice":"{1⅓ cups|260 g} cooked brown rice, never reheated"}
  },
  {
    name: "Mash the spiced beans",
    time: "5 min",
    text: "Warm the oil over medium heat in a {12-inch|30 cm} skillet. Stir the garlic, cumin and paprika for 20 seconds until fragrant. Add the beans, {3 tbsp|45 ml} water and {¼ tsp|1.5 g} salt if the beans are unsalted. Simmer 3–4 minutes, pressing about half the beans against the skillet until creamy. A spoon should leave a trail. Transfer to a bowl and wipe the skillet clean. Spread any beans for freezing in a shallow dish and chill promptly.",
    items: ["oil","garlic","cumin","paprika","beans","water","beanSalt"],
    portions: {"beans":"Drained pinto beans from step 1"},
    tools: ["Large skillet","Wooden spoon and bowl"]
  },
  {
    name: "Brighten the rice",
    time: "3 min",
    text: "For cold rice you’ll eat now, add up to {1 tbsp|15 ml} water, cover loosely and microwave in 45-second bursts, stirring until hot throughout at <strong>{165°F|74°C}</strong>. Skip this for fresh hot rice. Fluff with {1 tsp|5 ml} lime zest, {1 tbsp|15 ml} juice, cilantro and {⅛ tsp|0.75 g} salt if the rice is unsalted. If splitting the batch, divide the seasonings between the hot and cold rice in proportion to the portions.",
    items: ["rice","riceWater","lime","cilantro","riceSalt"],
    portions: {"rice":"Portioned brown rice from step 1","lime":"Zest and juice from step 1","cilantro":"Chopped cilantro from step 1"},
    tools: ["Covered microwave-safe bowl","Fork and instant-read thermometer"]
  },
  {
    name: "Fill and tuck",
    time: "5 min",
    text: "For a toddler, set aside warm rice and beans. Mash every bean smooth, soften with a splash of water and mix in a little finely shredded cheddar. Leave out salsa and crisp tortilla. For lunch now, warm the tortillas under a damp paper towel in the microwave for 20–30 seconds. On the lower third of each, layer a quarter of the beans, {⅓ cup|65 g} rice and {¼ cup|28 g} cheddar. Fold in both sides, tuck the bottom over the filling and roll snugly. For the freezer, use only chilled fillings, wrap individually and freeze promptly.",
    items: ["tortillas","cheddar"],
    tools: ["Cooked rice and beans, warm for today or chilled for freezing","Plate and damp paper towel"]
  },
  {
    name: "Toast seam side down",
    time: "4 min",
    text: "Set the dry skillet over medium heat. Lay today’s burritos seam side down in one layer. Toast for 1–2 minutes per side until golden and the cheddar softens. Work in batches if crowded. Halve diagonally and serve with salsa and any remaining lime wedges. Let the toddler portion cool before serving. <strong>Reheat rice only once.</strong> Eat the hot burritos now. Thaw frozen ones in the fridge, unwrap and reheat to {165°F|74°C} throughout before serving.",
    items: ["salsa"],
    tools: ["Rolled burritos and any remaining lime","Dry skillet, spatula and knife"]
  }
];
