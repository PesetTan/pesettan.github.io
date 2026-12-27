'use strict';
const groups = [
  ['For the roast', [
    ['beef','2 lb','900 g','beef tenderloin roast, trimmed and tied'],
    ['salt','7 g','7 g','kosher salt','About 1½ tsp Morton or 2½ tsp Diamond Crystal'],
    ['pepper','1 tsp','5 ml','freshly ground black pepper'],
    ['oil','1 tbsp','15 ml','avocado oil, for searing']
  ]],
  ['Garlic herb butter', [
    ['butter','3 tbsp','42 g','unsalted butter, softened'],
    ['garlic','4','4','garlic cloves, minced'],
    ['rosemary','1 tbsp','15 ml','chopped fresh rosemary'],
    ['thyme','1 tbsp','15 ml','fresh thyme leaves'],
    ['dijon','1 tsp','5 ml','Dijon mustard, optional']
  ]],
  ['Roasted vegetables', [
    ['potatoes','1½ lb','680 g','baby Yukon Gold potatoes, halved'],
    ['carrots','3','3','carrots, cut into thick chunks'],
    ['onion','1','1','large yellow onion, cut into wedges'],
    ['mushrooms','8 oz','225 g','cremini mushrooms, halved if large'],
    ['cloves','6','6','whole garlic cloves, peeled'],
    ['olive','2 tbsp','30 ml','olive oil'],
    ['extra','2 sprigs each','2 sprigs each','fresh rosemary and thyme'],
    ['season','','','Salt and black pepper, to taste']
  ]]
];
const steps = [
  {
    name:'Dry-brine the tenderloin',icon:'moon', time:'24 hours ahead',
    text:'Pat the beef dry and leave the butcher’s twine on. Sprinkle <strong>7 g of kosher salt</strong> evenly over all sides. Place the roast on a wire rack over a rimmed tray. Refrigerate uncovered on the bottom shelf at <strong>{40°F|4°C} or below for 24 hours</strong>.',
    items:['beef','salt']
  },
  {
    name:'Make the garlic herb butter',time:'5 min',
    text:'On cooking day, set the oven rack at <strong>level 3 of 5</strong>, counting from the bottom. Preheat to <strong>{425°F|220°C}</strong>. In a small bowl, stir together the softened butter, minced garlic, chopped rosemary, thyme leaves and optional Dijon. Set aside for after the sear.',
    items:['butter','garlic','rosemary','thyme','dijon']
  },
  {
    name:'Parboil the potatoes and carrots',time:'6–8 min + drying',
    text:'Cover the halved potatoes with cold, lightly salted water and bring to a boil. Simmer for <strong>6–8 minutes</strong>, adding the carrots for the final 3 minutes. The potatoes should still be firm in the center. Drain, let them steam-dry for 5 minutes, then shake gently to roughen the edges.',
    items:['potatoes','carrots','season']
  },
  {
    name:'Start the vegetables',time:'10–15 min',
    text:'Toss the potatoes and carrots with half the olive oil, the herb sprigs and a little salt and pepper. Spread in a single layer in the roasting pan. Roast uncovered for <strong>10–15 minutes</strong>. Sear the beef while the vegetables get a head start.',
    items:['olive','extra','season'],tools:['Use half the olive oil now and save the rest for step 6.']
  },
  {
    name:'Sear the beef',time:'5–7 min',
    text:'Remove the beef from the fridge. Blot any surface moisture, add the pepper and skip any extra salt. Heat the avocado oil in a heavy skillet over medium-high heat until shimmering. Sear for <strong>60–90 seconds per side</strong>, briefly browning both ends. Transfer to a plate and spread the garlic herb butter over the top and sides.',
    items:['pepper','oil'],tools:['Garlic herb butter from step 2']
  },
  {
    name:'Roast over the vegetables',time:'20–35 min',
    text:'Toss the onion, mushrooms and whole garlic cloves with the remaining oil. Add to the roasting pan and fit the oven-safe rack over the vegetables. Set the beef on the rack and roast uncovered at <strong>{425°F|220°C}</strong>. Check the center of the thickest part after 20 minutes. Keep roasting until it reaches <strong>{145°F|63°C}</strong>, even if it takes longer than 35 minutes.',
    items:['onion','mushrooms','cloves'],tools:['Remaining {1 tbsp|15 ml} olive oil','Roasting rack and meat thermometer']
  },
  {
    name:'Rest, slice and serve',time:'10–15 min',
    text:'Move the beef to a clean cutting board and tent loosely with foil. Let it rest for <strong>10–15 minutes</strong>. Meanwhile, toss the vegetables in the drippings and return them to the oven until thoroughly cooked, golden and fork-tender. Cut off the twine, slice the beef into {¾-inch|2 cm} medallions and spoon the hot pan juices over the slices.',
    items:[],tools:['Clean cutting board, foil and sharp knife']
  }
];
