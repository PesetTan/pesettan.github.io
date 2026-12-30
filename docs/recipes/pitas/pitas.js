'use strict';
const groups = [
  ["Chicken and pita pockets", [
    ["chicken","12 oz","340 g","fully cooked, chilled chicken, skin and bones removed","Use refrigerated roast chicken or leftover shawarma thighs. Weigh the meat after removing any bones."],
    ["pitas","4","4","soft whole-wheat pocket pitas","Choose 6-inch (15 cm) rounds that open into pockets."],
    ["plainYogurt","1 tbsp","15 g","extra plain Greek yogurt for a toddler, optional"]
  ]],
  ["Lemon and garlic dressing", [
    ["yogurt","½ cup","120 g","plain whole-milk Greek yogurt, pasteurized"],
    ["lemon","1 tbsp","15 ml","fresh lemon juice"],
    ["garlic","1 small clove","1 small clove","garlic, finely grated"],
    ["oil","1 tsp","5 ml","extra-virgin olive oil"],
    ["cumin","¼ tsp","1.25 ml","ground cumin"],
    ["salt","⅛–¼ tsp","0.75–1.5 g","fine sea salt","Start with the smaller amount, especially if the chicken is already seasoned."],
    ["dill","1 tbsp","4 g","finely chopped fresh dill"]
  ]],
  ["Crunchy vegetables", [
    ["cucumber","¾ cup","100 g","small-diced English cucumber","Measure after scooping out the watery center."],
    ["carrot","½ cup","55 g","finely grated carrot, about 1 medium"]
  ]]
];
const steps = [
  {
    name: "Shred the chilled chicken",
    time: "3 min",
    text: "Start with <strong>fully cooked, chilled chicken</strong> kept at {40°F|4°C} or colder. Remove skin, bones and tough bits. Pull the meat into short shreds. For a toddler, set aside some tender chicken now. Shred it finely across the grain and moisten with the extra plain yogurt or a splash of water.",
    items: ["chicken","plainYogurt"],
    tools: ["Clean board and knife","Two forks","Small bowl for the toddler portion"]
  },
  {
    name: "Whisk the garlic yogurt",
    time: "3 min",
    text: "In a large bowl, whisk the Greek yogurt with the lemon juice, finely grated garlic, olive oil, cumin and <strong>{⅛ tsp|0.75 g} fine sea salt</strong>. Chop and stir in the dill. The dressing should cling to a spoon. Keep it thick so it stays inside the pita.",
    items: ["yogurt","lemon","garlic","oil","cumin","salt","dill"],
    portions: {"salt":"{⅛ tsp|0.75 g} fine sea salt to start"},
    tools: ["Large mixing bowl","Fine grater","Whisk or fork"]
  },
  {
    name: "Dry the cucumber and grate the carrot",
    time: "4 min",
    text: "Wash the vegetables. Halve the cucumber lengthwise, scrape out the wet center with a teaspoon and cut the flesh into small dice. <strong>Pat the cucumber dry.</strong> Peel the carrot and grate it on the fine side of a box grater. Leave the raw vegetables out of the toddler portion.",
    items: ["cucumber","carrot"],
    tools: ["Teaspoon and clean towel","Peeler and box grater"]
  },
  {
    name: "Coat the chicken",
    time: "2 min",
    text: "Fold the chicken and carrot into the dressing. If eating now, fold in the dry cucumber. Taste a bite with a piece of pita. If it needs more salt, add up to {⅛ tsp|0.75 g} more to the whole bowl. For a packed lunch, keep the cucumber separate until you eat.",
    items: ["salt"],
    portions: {"salt":"Up to {⅛ tsp|0.75 g} more fine sea salt, only if needed"},
    tools: ["Mixing bowl with dressing","Shredded chicken, grated carrot and diced cucumber","Large spoon"]
  },
  {
    name: "Fill at lunchtime",
    time: "3 min",
    text: "Cut the pitas in half and gently open the pockets with your fingers. Divide the filling among the eight halves just before serving. For a toddler, offer the moistened chicken separately with small, thin pieces of soft pita. For later, <strong>pack the filling cold</strong> in a sealed container in an insulated bag with an ice pack above and below it. Wrap the bread separately.",
    items: ["pitas"],
    tools: ["Serrated knife","Spoon","For packing, a sealed container, insulated bag and two ice packs"]
  }
];
