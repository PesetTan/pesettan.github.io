'use strict';
const groups = [
  ["Smoky garlic crema · 4 servings", [
    ["sourCream","½ cup","120 g","sour cream"],
    ["lime","1 tsp","5 ml","fresh lime juice"],
    ["smokedPaprika","½ tsp","2.5 ml","mild smoked paprika for the crema"],
    ["garlicPowder","¼ tsp","1.25 ml","garlic powder"],
    ["onionPowder","¼ tsp","1.25 ml","onion powder"],
    ["cremaCumin","⅛ tsp","0.6 ml","ground cumin for the crema"],
    ["cremaSalt","⅛ tsp","0.75 g","fine sea salt for the crema"]
  ]],
  ["Mexican red rice", [
    ["jasmine","1⅓ cups","200 g","cooked white jasmine rice","Measure before seasoning. For rice from scratch, use ½ cup (95 g) dry jasmine rice instead."],
    ["riceOil","2 tsp","10 ml","olive oil for the rice"],
    ["riceOnion","2 tbsp","20 g","finely minced white onion"],
    ["riceGarlic","1 small clove","1 small clove","garlic, finely grated for the rice"],
    ["ricePaste","1 tbsp","16 g","no-salt-added tomato paste"],
    ["riceCumin","¼ tsp","1.25 ml","ground cumin for the rice"],
    ["riceBroth","2 tbsp","30 ml","unsalted vegetable broth","For dry rice, use ¾ cup (180 ml) total or follow the package ratio."],
    ["riceSalt","⅛ tsp","0.75 g","fine sea salt for the rice","Skip if the rice or broth is salted."]
  ]],
  ["Spiced pinto beans", [
    ["beans","1 can (15 oz)","1 can (425 g)","no-salt-added pinto beans, rinsed and drained","About 1½ cups (250 g) after draining."],
    ["oil","2 tsp","10 ml","olive oil for the beans"],
    ["garlic","1 clove","1 clove","garlic, finely grated for the beans"],
    ["cumin","¾ tsp","3.75 ml","ground cumin for the beans"],
    ["paprika","½ tsp","2.5 ml","mild paprika"],
    ["beanSalt","¼ tsp","1.5 g","fine sea salt for the beans","Omit if the beans are already salted."],
    ["water","3 tbsp","45 ml","water for the beans"]
  ]],
  ["To roll", [
    ["tortillas","4","4","large soft flour tortillas","Choose 10-inch (25 cm) tortillas so the ends tuck in."],
    ["cheddar","1 cup","113 g","freshly shredded sharp cheddar"]
  ]]
];
const steps = [
  {
    name: "Mix the smoky garlic crema",
    time: "2 min",
    text: "Stir {½ cup|120 g} sour cream with {1 tsp|5 ml} lime juice, {½ tsp|2.5 ml} smoked paprika, {¼ tsp|1.25 ml} each of garlic powder and onion powder, and {⅛ tsp|0.6 ml} each of ground cumin and fine salt. Mix until smooth. Cover and refrigerate for <strong>15–30 minutes</strong> while you make the burritos. Keep chilled until serving. If freezing the whole batch, save this step for serving day.",
    items: ["sourCream","lime","smokedPaprika","garlicPowder","onionPowder","cremaCumin","cremaSalt"],
    tools: ["Small bowl with a lid","Measuring spoons","Spoon"]
  },
  {
    name: "Prep and choose your rice method",
    time: "4 min prep",
    text: "Rinse and drain the beans, mince the onion, grate the two garlic cloves separately and shred the cheddar.<br><strong>Quick · 25–30 min total</strong><br>Measure {1⅓ cups|200 g} cooked jasmine rice. Use fresh hot rice or rice chilled within 1 hour and refrigerated for less than 24 hours. Use only freshly cooked rice for freezer batches.<br><strong>From scratch · 45–55 min total</strong><br>In a small saucepan, toast {½ cup|95 g} dry jasmine rice in {2 tsp|10 ml} olive oil over medium heat for 4–5 minutes, stirring until lightly golden. Add the onion and cook for 2 minutes. Stir in the smaller garlic clove, {1 tbsp|16 g} tomato paste and {¼ tsp|1.25 ml} cumin for 30 seconds.<br>Add {¾ cup|180 ml} broth total or follow the rice package ratio. Add {⅛ tsp|0.75 g} salt if the broth is unsalted. Bring to a boil, cover and simmer on low for 15–18 minutes until absorbed. Rest covered off heat for 10 minutes, then fluff. For freezing, spread in a shallow layer and chill within 1 hour.<br><strong>Make the beans in step 3 while the rice simmers, then skip to step 6.</strong>",
    items: ["jasmine","beans","riceOnion","riceGarlic","garlic","cheddar"],
    tools: ["Fine sieve","Knife and board","Grater","Measuring cup or scale","Small saucepan with a tight lid for dry rice"]
  },
  {
    name: "Mash the spiced beans",
    time: "5 min",
    text: "Warm {2 tsp|10 ml} oil over medium heat in a {12-inch|30 cm} skillet. Stir the larger grated garlic clove, {¾ tsp|3.75 ml} cumin and the paprika for 20 seconds until fragrant. Add the beans, {3 tbsp|45 ml} water and {¼ tsp|1.5 g} salt if the beans are unsalted. Simmer 3–4 minutes, pressing about half the beans against the skillet until creamy. A spoon should leave a trail. Transfer to a bowl and wipe the skillet clean. Spread any beans for freezing in a shallow dish and chill promptly.",
    items: ["oil","garlic","cumin","paprika","beans","water","beanSalt"],
    portions: {"beans":"Drained pinto beans from step 2","garlic":"Larger grated garlic clove from step 2"},
    tools: ["Large skillet","Wooden spoon and bowl"]
  },
  {
    name: "Cook the tomato base",
    time: "3 min",
    text: "If you made the Mexican rice from scratch, go to step 6. In the same skillet, warm {2 tsp|10 ml} oil over medium heat. Soften the minced onion for 2 minutes. Add the small grated garlic clove, {1 tbsp|16 g} tomato paste and {¼ tsp|1.25 ml} cumin. Stir for 30–60 seconds until the paste turns brick red and smells sweet. Lower the heat if it starts to catch.",
    items: ["riceOil","riceOnion","riceGarlic","ricePaste","riceCumin"],
    portions: {"riceOnion":"Minced onion from step 2","riceGarlic":"Small grated garlic clove from step 2"},
    tools: ["Wiped skillet and spatula"]
  },
  {
    name: "Finish the Mexican rice",
    time: "4 min",
    text: "If you made the rice from scratch, go to step 6. Stir {2 tbsp|30 ml} broth and {⅛ tsp|0.75 g} salt into the tomato base. Skip the salt if the broth or rice is salted. Fold in the jasmine rice, breaking up clumps gently. Cover over medium-low heat until hot, about 2–3 minutes. If starting with chilled rice, stir and check for <strong>{165°F|74°C} throughout</strong>. Give it longer if needed. Uncover and stir until the grains are evenly red and no liquid pools in the pan. Transfer to a bowl and wipe the skillet clean. For freezing, spread freshly made rice in a shallow layer and chill within 1 hour of cooking.",
    items: ["riceBroth","riceSalt","jasmine"],
    portions: {"jasmine":"Cooked jasmine rice from step 2"},
    tools: ["Skillet with lid and tomato base from step 4","Spatula and bowl","Instant-read thermometer","Shallow tray for freezer portions"]
  },
  {
    name: "Fill and tuck",
    time: "5 min",
    text: "If you started with dry rice, measure about {1⅓ cups|200 g} finished Mexican rice for four burritos. For a toddler, set aside warm rice and beans. Mash every bean smooth, soften with a splash of water and mix in a little finely shredded cheddar. Leave out the crema and crisp tortilla. For lunch now, warm the tortillas under a damp paper towel in the microwave for 20–30 seconds. On the lower third of each, layer a quarter each of the beans and Mexican rice, then {¼ cup|28 g} cheddar. Fold in both sides, tuck the bottom over the filling and roll snugly. For the freezer, roll only chilled fillings in soft tortillas, wrap individually and freeze promptly without toasting. Keep the sauce out of the freezer and mix it on serving day.",
    items: ["tortillas","cheddar"],
    portions: {"cheddar":"Shredded cheddar from step 2"},
    tools: ["Mexican rice and beans, warm for today or chilled for freezing","Plate and damp paper towel"]
  },
  {
    name: "Toast and serve with the crema",
    time: "4 min",
    text: "Set the dry skillet over medium heat. Lay today’s burritos seam side down in one layer. Toast for 1–2 minutes per side until golden and the cheddar softens. Work in batches if crowded.<br>Stir the chilled crema. If it’s too thick for dipping, add a few drops of water. Slice the burritos diagonally and serve about {2 tbsp|30 ml} of cool crema alongside each for dipping. Let the toddler portion cool before serving. <strong>Reheat rice only once.</strong> Eat the hot burritos now. Thaw frozen ones in the fridge, unwrap and reheat to {165°F|74°C} throughout before serving.",
    items: ["sourCream"],
    portions: {"sourCream":"Chilled smoky garlic crema from step 1"},
    tools: ["Rolled burritos for today","Dry skillet, spatula and knife","Spoon"]
  }
];
