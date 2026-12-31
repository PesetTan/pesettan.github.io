'use strict';
const groups = [
  ["Garlic butter and orzo", [
    ["butter","1 tbsp","14 g","unsalted butter"],
    ["garlic","2 cloves","2 cloves","garlic, finely grated"],
    ["orzo","1½ cups","255 g","dry orzo","Choose regular wheat orzo with a 9–10 minute cook time. Leave it unrinsed."],
    ["broth","3 cups","710 ml","unsalted vegetable broth","Room-temperature broth comes to a simmer faster than cold broth."],
    ["onion","½ tsp","2.5 ml","onion powder"],
    ["salt","¼ tsp","1.5 g","fine sea salt","Skip if your broth already contains added salt."]
  ]],
  ["Broccoli and cheddar", [
    ["broccoli","2½ cups","225 g","fresh broccoli florets","Measure after cutting away tough stalks."],
    ["milk","½ cup","120 ml","whole milk"],
    ["mustard","1 tsp","5 ml","smooth Dijon mustard"],
    ["cheddar","1¼ cups","140 g","freshly grated sharp yellow cheddar","Use a 5 oz block. Grate while the orzo simmers."],
    ["pepper","","","freshly ground black pepper for adult bowls, optional"]
  ]]
];
const steps = [
  {
    name: "Toast the orzo in garlic butter",
    time: "3 min",
    text: "Melt the butter over medium heat in a deep {12-inch|30 cm} skillet. Stir in the grated garlic and cook for 20 seconds, just until fragrant. Add the dry orzo and stir for 1 minute until glossy with a few golden edges.",
    items: ["butter","garlic","orzo"],
    tools: ["Deep {12-inch|30 cm} skillet","Fine grater","Flexible spatula"]
  },
  {
    name: "Simmer the orzo and prep the broccoli",
    time: "8–9 min",
    text: "Pour in {3 cups|710 ml} broth. Stir in the onion powder and {¼ tsp|1.5 g} salt, skipping the salt if using salted broth. Bring to a simmer over medium-high heat, then lower to a gentle bubble. <strong>Simmer uncovered for 5 minutes</strong>, scraping the bottom every minute. While the broth heats and the pasta cooks, cut the broccoli into {½-inch|1 cm} florets and grate the cheese.",
    items: ["broth","onion","salt","broccoli","cheddar"],
    tools: ["Knife and board","Box grater"]
  },
  {
    name: "Cook the broccoli until tender",
    time: "4–5 min",
    text: "Stir in the broccoli and simmer for 3 minutes, stirring often. Whisk {1 tsp|5 ml} smooth Dijon mustard into {½ cup|120 ml} whole milk until smooth. Stir the mixture into the orzo and simmer gently for 1–2 minutes. The broccoli should crush with a fork and the pasta should be tender with a little sauce between the grains. If the orzo is still firm and the pan looks dry, stir in {2 tbsp|30 ml} hot water and check again in 1 minute.",
    items: ["milk","mustard"],
    tools: ["Small whisk or fork","Prepared broccoli from step 2"]
  },
  {
    name: "Melt the cheddar off the heat",
    time: "2 min",
    text: "<strong>Take the skillet off the heat.</strong> Once the bubbling stops, stir in {1¼ cups|140 g} grated cheddar a handful at a time. Let each addition melt before adding more. The sauce should coat a spoon and slowly slide off. If it gets too thick, stir in a spoonful of warm water.",
    items: ["cheddar"],
    portions: {"cheddar":"{1¼ cups|140 g} sharp cheddar, grated in step 2"},
    tools: ["Flexible spatula"]
  },
  {
    name: "Spoon into bowls",
    time: "1 min",
    text: "Before adding pepper, set aside a small scoop for your child. Mash the soft broccoli into the orzo, loosen with a little water if sticky and let cool. Taste the remaining orzo and grind pepper over adult bowls if you like. Serve while the sauce is still loose.",
    items: ["pepper"],
    tools: ["Four shallow bowls","Fork"]
  }
];
