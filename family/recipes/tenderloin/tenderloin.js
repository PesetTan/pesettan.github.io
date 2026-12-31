'use strict';
const groups = [
  ['Bone-in ribeye roast', [
    ['ribeye','4 lb','1.81 kg','bone-in ribeye roast (standing rib roast)','Weight includes the bones. Choose an intact roast for the medium-rare option. Check the label for mechanical tenderization or injection.'],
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
  {name:'Slow-roast uncovered',icon:'therm',time:'About 60–90 min',
   text:'Roast at <strong>{325°F|163°C}</strong>. If using an oven-safe probe, insert it from the side into the thickest meat, away from bone and fat. For medium-rare, set the probe alarm to <strong>{120°F|49°C}</strong>. The final {130–135°F|54–57°C} target is below the USDA minimum and carries more risk. For a mechanically tenderized or injected roast, follow the label and cook to at least {145°F|63°C}, then rest at least 3 minutes. Start the clock now. Do steps 4–6 at <strong>10, 35 and 45 minutes</strong>.',
   items:['ribeye'],portions:{ribeye:'Seasoned ribeye in its roasting pan'},tools:['Oven-safe probe or instant-read thermometer','Timer']},
  {name:'Parboil the vegetables',time:'At 10 min',
   text:'Cover the halved potatoes with cold water and bring to a boil. Simmer for 6–8 minutes, adding the carrots for the last 3 minutes. Drain while the centers are still firm. Let them steam-dry for 5 minutes, then shake gently to roughen the potato edges.',
   items:['potatoes','carrots'],tools:['Pot and colander']},
  {name:'Add the vegetables to the pan',time:'At 35 min',
   text:'Toss the potatoes and carrots with onion, mushrooms, whole garlic cloves, olive oil and herb sprigs. Season lightly. Set the hot pan on a trivet. Spread the vegetables in one layer around the rack, keeping the beef in place. Return to the oven at {325°F|163°C}. Check the beef at 45 minutes from the start of roasting.',
   items:['potatoes','carrots','onion','mushrooms','cloves','olive','extra','season'],portions:{potatoes:'Parboiled potatoes',carrots:'Parboiled carrots'},tools:['Large bowl','Oven mitts and heatproof trivet']},
  {name:'Check the center of the roast',icon:'therm',time:'From 45 min',
   text:'At 45 minutes, or sooner if the alarm sounds, check several spots with an instant-read thermometer. Avoid ribs and fat. <strong>Pull the roast at {120°F|49°C}</strong> in the coolest spot for medium-rare. Check every 5–10 minutes, then every 2–3 minutes near the target. The center keeps cooking during the rest. For the USDA option, pull at {145°F|63°C} instead.',
   items:['ribeye'],portions:{ribeye:'Ribeye in the oven'},tools:['Instant-read thermometer']},
  {name:'Rest the beef and crisp the vegetables',time:'20–30 min rest',
   text:'Transfer the beef, bones down, to the clean metal pan reserved for searing. Remove the probe and raise the oven to <strong>{425°F|220°C}</strong>. Rest the beef uncovered for <strong>20–30 minutes</strong> through step 8. Remove the roasting rack and herb stems. Spoon off excess fat, toss the vegetables and return them to the oven as it heats. Allow 15–20 minutes, until browned, fork-tender and at least {165°F|74°C} where exposed to meat juices. Check the beef again after 15 minutes of rest.',
   items:[],tools:['Clean metal pan rated for {500°F|260°C}','Instant-read thermometer, oven mitts and slotted spoon']},
  {name:'Heat the oven and make the butter',time:'During the rest',
   text:'Take out the cooked vegetables and keep them warm. If the medium-rare roast has reached {130°F|54°C}, turn the oven off and use the skillet option in step 9. Otherwise, heat the oven to <strong>{500°F|260°C}</strong>. Melt the butter over low heat. Stir in the minced garlic and cook gently for 1–2 minutes until fragrant, keeping it pale. Off heat, stir in the chopped rosemary, thyme leaves and optional Dijon. Set aside until carving.',
   items:['ribButter','ribGarlic','rosemary','thyme','dijon'],tools:['Small saucepan and spoon']},
  {name:'Reverse-sear the crust',time:'About 5–8 min',
   text:'After at least 20 minutes of rest, check the center again. Spoon off any juices and blot the fat cap dry. If the medium-rare roast has already reached <strong>{130°F|54°C}</strong>, skip the oven. For extra browning, use tongs to hold just the fat cap against a hot dry skillet for 30–60 seconds. Go to step 10. <strong>For the oven sear,</strong> return the beef alone, fat up, to <strong>level 2 at {500°F|260°C}</strong>. Check after 3 minutes, then every minute. Stop when the crust is deep brown or the center reaches {130°F|54°C}, whichever comes first. For the USDA option, sear just until browned.',
   items:['ribeye'],portions:{ribeye:'Rested ribeye on the searing pan'},tools:['Instant-read thermometer','Oven mitts','Heatproof bowl and spoon','Paper towels','Optional heavy skillet and tongs']},
  {name:'Check, rest and carve',time:'5 min rest + carve',
   text:'Rest on a clean board for <strong>5 minutes</strong>. Aim for <strong>{130–135°F|54–57°C} at carving</strong> for rosy medium-rare beef. If still below {130°F|54°C}, let the oven drop to {325°F|163°C}, return the roast and check every 3–5 minutes until it reaches {130°F|54°C}. Rest again. Remove twine and cut along the ribs. <strong>Set aside a thick slice for your child in step 11</strong> before adding butter. Slice the rest across the grain and spoon warm garlic butter over the cut faces.',
   items:[],tools:['Instant-read thermometer','Clean board and carving knife','Garlic herb butter','Roasted vegetables']},
  {name:'Finish the child’s portion separately',time:'Cook + 3 min rest',
   text:'<strong>Do not serve medium-rare beef to a toddler.</strong> Put the reserved slice in a small skillet with a splash of water. Cover with a lid. Cook over medium heat, turning once. Insert a clean thermometer from the side. Once the center reaches <strong>at least {145°F|63°C}</strong>, move to a clean plate and <strong>rest at least 3 minutes</strong>. Trim fat, crust and gristle. Shred finely across the grain, moisten and cool. Mash soft vegetables alongside. Use the same temperature and rest for other higher-risk diners.',
   items:[],tools:['Reserved thick slice','Small skillet with lid and a splash of water','Clean thermometer, plate and utensils']}
];
