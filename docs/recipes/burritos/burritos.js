'use strict';
const groups = [
  ["Garlic butter jasmine rice", [
    ["jasmine","1⅓ cups","200 g","cooked white jasmine rice","Use fresh hot rice or rice chilled within 1 hour and refrigerated for less than 24 hours. Reheat only once."],
    ["riceButter","1 tbsp","14 g","unsalted butter"],
    ["garlicPowder","¼ tsp","1.25 ml","garlic powder","Use plain garlic powder, not garlic salt."],
    ["riceSalt","⅛ tsp","0.75 g","fine sea salt for the rice","Skip if the rice is already salted."],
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
    name: "Prep the filling",
    time: "3 min",
    text: "Measure {1⅓ cups|200 g} cooked white jasmine rice. For lunch now, use fresh hot rice or rice chilled within 1 hour and refrigerated for less than 24 hours. For the freezer, start with freshly cooked rice. Rinse and drain the beans, grate the garlic clove and shred the cheddar.",
    items: ["jasmine","beans","garlic","cheddar"],
    tools: ["Fine sieve","Grater","Measuring cup or scale"]
  },
  {
    name: "Mash the spiced beans",
    time: "5 min",
    text: "Warm the oil over medium heat in a {12-inch|30 cm} skillet. Stir the grated garlic, cumin and paprika for 20 seconds until fragrant. Add the beans, {3 tbsp|45 ml} water and {¼ tsp|1.5 g} salt if the beans are unsalted. Simmer 3–4 minutes, pressing about half the beans against the skillet until creamy. A spoon should leave a trail. Transfer to a bowl and wipe the skillet clean. Spread any beans for freezing in a shallow dish and chill promptly.",
    items: ["oil","garlic","cumin","paprika","beans","water","beanSalt"],
    portions: {"beans":"Drained pinto beans from step 1","garlic":"Grated garlic clove from step 1"},
    tools: ["Large skillet","Wooden spoon and bowl"]
  },
  {
    name: "Make garlic butter jasmine rice",
    time: "3 min",
    text: "If using chilled rice for lunch, sprinkle it with up to {1 tbsp|15 ml} water. Cover loosely and microwave in 45-second bursts, stirring until it reaches {165°F|74°C} throughout. For fresh hot rice, skip reheating. In a separate bowl, melt {1 tbsp|14 g} butter in short microwave bursts. Stir in {¼ tsp|1.25 ml} garlic powder and {⅛ tsp|0.75 g} salt if the rice is unsalted. Gently fluff the garlic butter through the hot rice with a fork. <strong>For freezing,</strong> spread the seasoned fresh rice in a shallow layer and chill within 1 hour of cooking.",
    items: ["jasmine","riceWater","riceButter","garlicPowder","riceSalt"],
    portions: {"jasmine":"Cooked jasmine rice from step 1"},
    tools: ["Microwave-safe bowls and vented cover","Fork and instant-read thermometer","Shallow tray for freezer portions"]
  },
  {
    name: "Fill and tuck",
    time: "5 min",
    text: "For a toddler, set aside warm rice and beans. Mash every bean smooth, soften with a splash of water and mix in a little finely shredded cheddar. Leave out salsa and crisp tortilla. For lunch now, warm the tortillas under a damp paper towel in the microwave for 20–30 seconds. On the lower third of each, layer a quarter of the beans, {⅓ cup|50 g} garlic butter jasmine rice and {¼ cup|28 g} cheddar. Fold in both sides, tuck the bottom over the filling and roll snugly. For the freezer, use only chilled fillings, wrap individually and freeze promptly.",
    items: ["tortillas","cheddar"],
    portions: {"cheddar":"Shredded cheddar from step 1"},
    tools: ["Cooked rice and beans, warm for today or chilled for freezing","Plate and damp paper towel"]
  },
  {
    name: "Toast seam side down",
    time: "4 min",
    text: "Set the dry skillet over medium heat. Lay today’s burritos seam side down in one layer. Toast for 1–2 minutes per side until golden and the cheddar softens. Work in batches if crowded. Halve diagonally and serve with salsa on the side. Let the toddler portion cool before serving. <strong>Reheat rice only once.</strong> Eat the hot burritos now. Thaw frozen ones in the fridge, unwrap and reheat to {165°F|74°C} throughout before serving.",
    items: ["salsa"],
    tools: ["Rolled burritos for today","Dry skillet, spatula and knife"]
  }
];
