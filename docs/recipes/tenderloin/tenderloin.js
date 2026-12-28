'use strict';
const groups = [
  ['Bone-in ribeye roast', [
    ['ribeye','4 lb','1.81 kg','bone-in ribeye roast (standing rib roast)','Weight includes the bones. Ask the butcher to tie the ribs back on if detached.'],
    ['brineSalt','13 g','13 g','kosher salt for the dry brine','About 2¾ tsp Morton or 4½ tsp Diamond Crystal. Skip for a pre-salted roast.'],
    ['pepper','1 tsp','5 ml','freshly ground black pepper']
  ]],
  ['Garlic herb butter for serving', [
    ['ribButter','4 tbsp','57 g','unsalted butter'],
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
   text:'Skip this step for a pre-salted roast. For plain beef, pat dry and rub <strong>13 g kosher salt total</strong> over the meat and fat. Set the roast bones down, fat up, on a wire rack over a rimmed tray. Refrigerate <strong>uncovered on the bottom shelf</strong> at {40°F|4°C} or below for <strong>24–48 hours</strong>. Aim for 36 hours if freshly bought. Include brining in the 3–5 days of fridge storage from purchase. If skipping the brine, salt just before roasting in step 2.',
   items:['ribeye','brineSalt'],tools:['Wire rack and rimmed tray']},
  {name:'Prepare the ribeye',time:'15–20 min',
   text:'Set the oven rack at <strong>level 2 of 5</strong> from the bottom. Preheat to <strong>{325°F|163°C}</strong>. Pat the beef dry. If it is still unsalted, apply the 13 g of salt now. Add the pepper. Set the roast <strong>bones down, fat up</strong> on a rack in a shallow metal roasting pan. Leave room for the vegetables. The sear comes last. Save the butter and minced garlic for step 8.',
   items:['ribeye','pepper'],portions:{ribeye:'{4 lb|1.81 kg} bone-in ribeye from step 1'},tools:['Shallow metal roasting pan with rack','Clean rimmed metal pan rated for {500°F|260°C} for the final sear']},
  {name:'Slow-roast uncovered',icon:'therm',time:'About 92–100 min',
   text:'If using an oven-safe probe, insert it from the side into the thickest part, clear of bone and fat. Roast uncovered at <strong>{325°F|163°C}</strong>. Start the clock when the beef goes in. Set reminders for <strong>20, 45 and 75 minutes</strong>. Steps 4–6 happen during this roast. Prep the vegetables now.',
   items:['ribeye'],portions:{ribeye:'Seasoned ribeye in its roasting pan'},tools:['Oven-safe probe or instant-read thermometer','Timer']},
  {name:'Parboil the vegetables',time:'At 20 min',
   text:'Cover the halved potatoes with cold water and bring to a boil. Simmer for 6–8 minutes, adding the carrots for the last 3 minutes. Drain while the centers are still firm. Let them steam-dry for 5 minutes, then shake gently to roughen the potato edges.',
   items:['potatoes','carrots'],tools:['Pot and colander']},
  {name:'Add the vegetables to the pan',time:'At 45 min',
   text:'Toss the potatoes and carrots with onion, mushrooms, whole garlic cloves, olive oil and herb sprigs. Season lightly. Set the hot pan on a trivet. Spread the vegetables in one layer around the rack, keeping the beef in place. Return to the oven at {325°F|163°C}. Keep the original timers running.',
   items:['potatoes','carrots','onion','mushrooms','cloves','olive','extra','season'],portions:{potatoes:'Parboiled potatoes',carrots:'Parboiled carrots'},tools:['Large bowl','Oven mitts and heatproof trivet']},
  {name:'Check the center of the roast',icon:'therm',time:'At 75 min',
   text:'Check several spots in the thickest meat, avoiding fat and ribs. Keep roasting until the coolest reading reaches <strong>{145°F|63°C}</strong>. Recheck every 5–10 minutes, more often near the target. A thick roast may need longer than the estimate. If the probe reaches the target early, confirm in several spots and move to step 7.',
   items:['ribeye'],portions:{ribeye:'Ribeye in the oven'},tools:['Instant-read thermometer']},
  {name:'Rest the beef and crisp the vegetables',time:'20–30 min rest',
   text:'Transfer the beef, bones down, to the clean metal pan reserved for searing. Remove the probe. Tent loosely with foil and rest for <strong>20–30 minutes</strong> through step 8. Raise the oven to <strong>{425°F|220°C}</strong>. Remove the roasting rack and herb stems. Spoon off excess fat, toss the vegetables and return them to the oven as it heats. Allow 15–20 minutes, until browned, fork-tender and at least {165°F|74°C} where exposed to meat juices.',
   items:[],tools:['Clean metal pan rated for {500°F|260°C}','Foil, oven mitts and slotted spoon']},
  {name:'Heat the oven and make the butter',time:'During the rest',
   text:'Take out the vegetables and keep them warm. Turn the oven up to <strong>{500°F|260°C}</strong>. While it heats, melt the butter over low heat. Stir in the minced garlic and cook gently for 1–2 minutes until fragrant, keeping it pale. Off heat, stir in the chopped rosemary, thyme leaves and optional Dijon. Set aside until carving.',
   items:['ribButter','ribGarlic','rosemary','thyme','dijon'],tools:['Small saucepan and spoon']},
  {name:'Reverse-sear at high heat',time:'6–10 min',
   text:'After at least 20 minutes of rest, with the oven at <strong>{500°F|260°C}</strong>, remove the foil. Spoon any pooled juices into a heatproof bowl. Blot the fat cap dry. Return the beef alone on its clean pan to <strong>level 2</strong>, fat up. Check at 5 minutes, then every minute. Sear until the crust is deep brown and crisp, usually 6–10 minutes.',
   items:['ribeye'],portions:{ribeye:'Rested ribeye on the searing pan'},tools:['Oven mitts','Heatproof bowl and spoon','Paper towels']},
  {name:'Rest, carve and serve',time:'5 min rest + carve',
   text:'Confirm the center is at least <strong>{145°F|63°C}</strong> before removing the beef. Rest on a clean board for <strong>5 minutes</strong>. Remove any twine, cut along the curve of the ribs and slice thinly across the grain. For a toddler, trim fat and crust, finely shred tender beef, mash the soft vegetables and let cool. Spoon the warm garlic butter over the cut faces of the remaining slices to keep the crust crisp.',
   items:[],tools:['Instant-read thermometer','Clean board and carving knife','Garlic herb butter','Roasted vegetables']}
];
