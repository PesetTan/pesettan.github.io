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
  {name:'Dry-brine the day before',icon:'moon',time:'5 min + 24 hr',
   text:'Pat the roast dry. Season the exposed meat and fat with <strong>13 g kosher salt total</strong>. Skip the salt if already seasoned. Set bones down on a wire rack over a rimmed tray. Refrigerate uncovered on the bottom shelf at <strong>{40°F|4°C} or below for 24 hours</strong>.',
   items:['ribeye','brineSalt'],tools:['Wire rack and rimmed tray']},
  {name:'Heat the oven and mix the butter',time:'10–15 min',
   text:'Set the oven rack at <strong>level 2 of 5</strong> from the bottom so the tall roast sits near the oven center. Heat to <strong>{325°F|163°C}</strong>. Mix the butter with the minced garlic, chopped rosemary, thyme leaves and optional Dijon. Fit an oven-safe rack into a shallow metal roasting pan.',
   items:['ribButter','ribGarlic','rosemary','thyme','dijon'],tools:['Small bowl','Roasting pan with rack']},
  {name:'Sear, then spread the butter',time:'6–8 min',
   text:'Blot the beef dry and add pepper. Heat the avocado oil in a heavy skillet over medium-high. Brown the fat cap and exposed meaty sides for 60–90 seconds each. Set the roast on the roasting rack, <strong>bones down, fat up</strong>. Spread the garlic butter over the top and sides.',
   items:['ribeye','pepper','oil'],tools:['Heavy skillet and tongs','Prepared garlic butter']},
  {name:'Start the roast uncovered',icon:'therm',time:'92–100 min total',
   text:'If using an oven-safe probe, insert it from the side into the thickest meat, clear of bone and fat. Roast uncovered at <strong>{325°F|163°C}</strong>. Start a timer now. Begin the vegetables after <strong>25 minutes</strong> and check the beef at <strong>75 minutes</strong>. The next three steps happen within this roasting time.',
   items:['ribeye'],tools:['Oven-safe probe or instant-read thermometer','Timer']},
  {name:'Parboil the potatoes and carrots',time:'At 25 min',
   text:'Cover the potatoes with cold water and bring to a boil. Simmer for 6–8 minutes, adding carrots for the last 3 minutes. Drain while still firm in the center. Let steam escape for 5 minutes, then shake gently to roughen the potatoes.',
   items:['potatoes','carrots'],tools:['Pot and colander']},
  {name:'Add the vegetables',time:'At 45 min',
   text:'Toss the potatoes and carrots with onion, mushrooms, whole garlic, olive oil and herb sprigs. Season lightly. Carefully spread around and under the roasting rack in one layer. Use a second rimmed pan for overflow. Leave the beef uncovered and continue at <strong>{325°F|163°C}</strong>.',
   items:['potatoes','carrots','onion','mushrooms','cloves','olive','extra','season'],tools:['Large bowl','Oven mitts']},
  {name:'Check the thickest part',icon:'therm',time:'At 75 min',
   text:'Use a thermometer to check several spots in the thickest meat, avoiding ribs and fat. Continue roasting until the coolest center reaches <strong>{145°F|63°C}</strong> before you take it out. Recheck every 5–10 minutes as it gets close. The thermometer decides when the roast is ready.',
   items:['ribeye'],tools:['Meat thermometer']},
  {name:'Rest the beef and crisp the vegetables',time:'20–25 min',
   text:'Transfer the beef to a clean board and tent loosely with foil for <strong>20–25 minutes</strong>. Raise the oven to <strong>{425°F|220°C}</strong>. Remove the roasting rack and herb stems. Spoon off excess fat, toss the vegetables and roast until golden and fork-tender, about 15–20 minutes. Check that any vegetables exposed to meat juices reach {165°F|74°C}.',
   items:['potatoes','carrots','onion','mushrooms','cloves'],tools:['Clean cutting board','Foil and oven mitts']},
  {name:'Carve across the grain',time:'5 min',
   text:'Remove any twine. Follow the curve of the ribs with a sharp knife to separate the bones. Slice the meat thinly across the grain. For a toddler, trim away fat and gristle, finely chop tender beef, mash the soft vegetables and let the serving cool.',
   items:['ribeye'],tools:['Carving knife and fork']}
];
