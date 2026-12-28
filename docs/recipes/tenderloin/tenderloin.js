'use strict';
const groups = [
  ['Bone-in ribeye roast', [
    ['ribeye','4 lb','1.81 kg','bone-in ribeye roast (standing rib roast)','Weight includes the bones. Keep any butcher’s twine in place until carving.'],
    ['brineSalt','13 g','13 g','kosher salt for the dry brine','About 2¾ tsp Morton or 4½ tsp Diamond Crystal. Skip for a pre-salted roast.'],
    ['pepper','1 tsp','5 ml','freshly ground black pepper'],
    ['oil','1 tbsp','15 ml','avocado oil, for searing']
  ]],
  ['Garlic herb butter', [
    ['ribButter','4 tbsp','57 g','unsalted butter, softened'],
    ['ribGarlic','6 cloves','6 cloves','garlic, minced'],
    ['rosemary','1 tbsp','15 ml','finely chopped fresh rosemary'],
    ['thyme','1 tbsp','15 ml','fresh thyme leaves'],
    ['dijon','1 tsp','5 ml','Dijon mustard, optional']
  ]],
  ['Roasted vegetables', [
    ['potatoes','1½ lb','680 g','baby Yukon Gold potatoes, halved'],
    ['carrots','3','3','carrots, cut into thick chunks'],
    ['onion','1 large','1 large','yellow onion, cut into wedges'],
    ['mushrooms','8 oz','225 g','cremini mushrooms, halved if large'],
    ['cloves','6 cloves','6 cloves','garlic, peeled and left whole'],
    ['olive','2 tbsp','30 ml','olive oil'],
    ['extra','2 sprigs each','2 sprigs each','fresh rosemary and thyme'],
    ['season','','','Salt and pepper for the vegetables, to taste']
  ]]
];
const steps = [
  {name:'Dry-brine the roast',icon:'moon',time:'5 min + 24–48 hr',
   text:'Skip this step for a pre-salted roast. For plain beef, pat dry and rub <strong>13 g kosher salt total</strong> over the meat and fat. Set the roast bones down, fat up, on a wire rack over a rimmed tray. Refrigerate <strong>uncovered on the bottom shelf</strong> at {40°F|4°C} or below for <strong>24–48 hours</strong>. Aim for 36 hours if freshly bought. Include brining in the 3–5 days of fridge storage from purchase. If cooking today, salt just before searing instead.',
   items:['ribeye','brineSalt'],tools:['Wire rack and rimmed tray']},
  {name:'Heat the oven and mix the butter',time:'10–15 min',
   text:'Set the oven rack at <strong>level 2 of 5</strong> from the bottom so the tall roast sits near the oven center. Heat to <strong>{325°F|163°C}</strong>. Mix the butter with the minced garlic, chopped rosemary, thyme leaves and optional Dijon. Fit an oven-safe rack into a shallow metal roasting pan.',
   items:['ribButter','ribGarlic','rosemary','thyme','dijon'],tools:['Small bowl','Roasting pan with rack']},
  {name:'Sear, then spread the butter',time:'6–8 min',
   text:'Blot any surface moisture. If the roast is still unsalted, apply the 13 g of salt now. Add pepper. Heat the avocado oil in a heavy skillet over medium-high. Brown the fat cap and exposed meaty sides for 60–90 seconds each. Set the roast on the roasting rack, <strong>bones down, fat up</strong>. Spread the garlic butter over the top and sides.',
   items:['ribeye','pepper','oil'],portions:{ribeye:'Seasoned bone-in roast'},tools:['Heavy skillet and tongs','Prepared garlic butter']},
  {name:'Start the roast uncovered',icon:'therm',time:'92–100 min total',
   text:'If using an oven-safe probe, insert it from the side into the thickest meat, clear of bone and fat. Roast uncovered at <strong>{325°F|163°C}</strong>. Set timers for <strong>20, 45 and 75 minutes</strong> from now. Prep the vegetables while the roast cooks. Steps 5–7 are part of the 92–100 minutes of roasting.',
   items:['ribeye'],portions:{ribeye:'Seared roast with herb butter'},tools:['Oven-safe probe or instant-read thermometer','Timer']},
  {name:'Parboil the potatoes and carrots',time:'At 20 min',
   text:'Cover the halved potatoes with cold water and bring to a boil. Simmer for 6–8 minutes, adding carrots for the last 3 minutes. Drain while still firm in the center. Let steam escape for 5 minutes, then shake gently to roughen the potatoes.',
   items:['potatoes','carrots'],tools:['Pot and colander']},
  {name:'Add the vegetables',time:'At 45 min',
   text:'Toss the potatoes and carrots with onion, mushrooms, whole garlic, olive oil and herb sprigs. Season lightly. With oven mitts, set the pan on a heatproof surface. Spread vegetables in one layer around the rack without lifting the roast. Put any extra on a rimmed sheet pan. Return to the oven at <strong>{325°F|163°C}</strong>. Keep the original timers running.',
   items:['potatoes','carrots','onion','mushrooms','cloves','olive','extra','season'],portions:{potatoes:'Parboiled potatoes',carrots:'Parboiled carrots'},tools:['Large bowl','Oven mitts and heatproof trivet','Rimmed sheet pan if needed']},
  {name:'Check the thickest part',icon:'therm',time:'At 75 min',
   text:'Check several spots in the thickest meat, avoiding ribs and fat. Continue roasting until the lowest reading reaches <strong>{145°F|63°C}</strong>. Recheck every 5–10 minutes. If it reaches temperature early, take it out and finish the vegetables separately.',
   items:['ribeye'],portions:{ribeye:'Roast in the oven'},tools:['Meat thermometer']},
  {name:'Rest the beef and crisp the vegetables',time:'20–25 min',
   text:'Move the beef to a clean board and tent loosely with foil for <strong>20–25 minutes</strong>. Raise the heat to <strong>{425°F|220°C}</strong>. Remove the rack and herb stems. Spoon off excess fat, toss and return the vegetables to the oven as it heats. Allow 15–20 minutes, until golden and fork-tender. Check that vegetables exposed to meat juices reach {165°F|74°C}.',
   items:[],tools:['Roast and vegetables in the roasting pan','Clean cutting board','Foil and oven mitts']},
  {name:'Carve across the grain',time:'5 min',
   text:'Remove any twine. If the ribs are still attached, cut along their curve to free the meat. Slice thinly across the grain. For a toddler, trim away fat and gristle, finely chop tender beef, mash the soft vegetables and let the serving cool.',
   items:['ribeye'],portions:{ribeye:'Rested roast'},tools:['Carving knife and fork']}
];
