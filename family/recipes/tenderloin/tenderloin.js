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
   text:'Set the oven rack at <strong>level 2 of 5</strong> from the bottom. Preheat to <strong>{325°F|163°C}</strong>. Pat the beef dry. If it is still unsalted, apply the 13 g of salt now. Add the pepper. Set the roast <strong>bones down, fat up</strong> on a rack in a shallow, dry metal roasting pan. <strong>Start with the beef alone.</strong> Leave space around the rack for vegetables. Keep the pan uncovered and skip the water or broth. Save the butter and minced garlic for step 8.',
   items:['ribeye','pepper'],portions:{ribeye:'{4 lb|1.81 kg} bone-in ribeye from step 1'},tools:['Shallow metal roasting pan with rack','Clean rimmed metal pan rated for {500°F|260°C} for the final sear']},
  {name:'Slow-roast uncovered',icon:'therm',time:'About 60–90 min',
   text:'Start the clock when the beef goes into the <strong>{325°F|163°C}</strong> oven. For a {4 lb|1.81 kg} bone-in roast, allow roughly <strong>60–90 minutes to reach {120°F|49°C}</strong>. Thickness affects the timing. If using an oven-safe probe, insert it from the side, clear of ribs and fat. Set the alarm for {120°F|49°C} for medium-rare. Start checking by 45 minutes.<br><strong>While the beef roasts</strong><br>Start step 4 at 10 minutes. Add the vegetables to the same pan at 35 minutes.<br><strong>Food safety.</strong> The rosy {130–135°F|54–57°C} finish carries more risk. USDA guidance is at least {145°F|63°C} before removal and a 3-minute rest. Use that minimum for injected or mechanically tenderized beef and follow the label.',
   items:['ribeye'],portions:{ribeye:'Seasoned ribeye in its roasting pan'},tools:['Oven-safe probe or instant-read thermometer','Timer']},
  {name:'Parboil the vegetables',time:'At 10 min',
   text:'<strong>10 minutes after the beef goes in,</strong> cover the halved potatoes with cold water in a pot. Bring to a boil, then simmer for 6–8 minutes. Add the carrots for the last 3 minutes. Drain while the centers are still firm. Steam-dry in the colander for 5 minutes, then shake gently to roughen the potato edges. Leave the onion, mushrooms and garlic raw.',
   items:['potatoes','carrots'],tools:['Pot and colander']},
  {name:'Add the vegetables to the pan',time:'At 35 min',
   text:'Toss the potatoes, carrots, onion, mushrooms, whole garlic and herb sprigs with {2 tbsp|30 ml} olive oil. Season lightly with salt and pepper.<br><strong>35 minutes after the beef goes in,</strong> set the hot roasting pan on a trivet. Leave the beef on its rack. Spread the vegetables directly on the pan bottom around the rack in one layer, potatoes cut side down, to catch the drippings. Use a second sheet pan for any that won’t fit. Roast uncovered at {325°F|163°C}. Check the beef at 45 minutes.',
   items:['potatoes','carrots','onion','mushrooms','cloves','olive','extra','season'],portions:{potatoes:'Parboiled potatoes',carrots:'Parboiled carrots'},tools:['Large bowl','Oven mitts and heatproof trivet']},
  {name:'Check the center of the roast',icon:'therm',time:'From 45 min',
   text:'Check at <strong>45 minutes</strong> or earlier if the probe sounds. Insert an instant-read thermometer from the side into the thickest meat. Check a few spots away from ribs and pockets of fat. Use the lowest reading. Recheck every 5–10 minutes, then every 2–3 minutes as you approach the target.<br><strong>For medium-rare, pull at {120°F|49°C}</strong> even if the vegetables need longer. The center will keep warming as it rests. For the USDA option, roast to at least {145°F|63°C} before removing the beef. Allow extra time.',
   items:['ribeye'],portions:{ribeye:'Ribeye in the oven'},tools:['Instant-read thermometer']},
  {name:'Rest the beef and crisp the vegetables',time:'20–30 min rest',
   text:'Transfer the beef, bones down, to a clean metal pan. Remove the probe. Rest uncovered for <strong>20–30 minutes</strong>. Set a timer to check the center after <strong>15 minutes of rest</strong>.<br>Raise the oven to <strong>{425°F|220°C}</strong>. Remove the roasting rack and herb stems. Spoon off excess fat, toss the vegetables in the drippings and spread them out again. Return them to the oven as it heats. Roast for <strong>15–20 minutes</strong>, turning halfway. Give them longer if needed to brown and become fork-tender. Check for at least <strong>{165°F|74°C}</strong> wherever beef juices touched them.',
   items:[],tools:['Clean metal pan rated for {500°F|260°C}','Instant-read thermometer, oven mitts and slotted spoon']},
  {name:'Make the garlic herb butter',time:'During the rest',
   text:'Transfer the vegetables to a clean serving dish and keep warm. <strong>Only the beef goes back in for the oven sear.</strong> For medium-rare, turn off the oven if the center has reached {130°F|54°C}. Otherwise, preheat to <strong>{500°F|260°C}</strong>. For the USDA option, use the oven sear.<br>Melt the butter over low heat. Cook the minced garlic gently for 1–2 minutes, keeping it pale. Off heat, stir in rosemary, thyme and optional Dijon. Save for carving.',
   items:['ribButter','ribGarlic','rosemary','thyme','dijon'],tools:['Small saucepan and spoon']},
  {name:'Choose one sear',time:'5–8 min or 30–60 sec',
   text:'After at least 20 minutes of rest, check the center again <strong>just before searing</strong>. Spoon off juices and pat the fat cap dry.<br><strong>Oven · Below {130°F|54°C} or USDA option</strong><br>Put the roast alone, fat up, on level 2 at {500°F|260°C}. Allow about 5–8 minutes. Check after 3 minutes, then every minute. Stop as soon as the crust browns or the center hits {130°F|54°C}. For the USDA option, use this oven method and stop when browned.<br><strong>Skillet · Medium-rare at {130°F|54°C} or above</strong><br>Skip the oven. If the crust needs color, hold just the fat cap against a hot dry skillet with sturdy tongs for 30–60 seconds. If already browned, go straight to step 10.',
   items:['ribeye'],portions:{ribeye:'Rested ribeye on the searing pan'},tools:['Instant-read thermometer','Oven mitts','Heatproof bowl and spoon','Paper towels','Optional heavy skillet and tongs']},
  {name:'Check, rest and carve',time:'5 min rest + carve',
   text:'Rest on a clean board for <strong>5 minutes</strong>. Aim for <strong>{130–135°F|54–57°C} at carving</strong> for rosy medium-rare beef. If still below {130°F|54°C}, bring the oven to {325°F|163°C}. Return the roast and check every 3–5 minutes until it reaches {130°F|54°C}. Rest another 5 minutes. Remove twine and cut along the ribs. <strong>Set aside a thick slice for your child in step 11</strong> before adding butter. Slice the rest across the grain and spoon warm garlic butter over the cut faces.',
   items:[],tools:['Instant-read thermometer','Clean board and carving knife','Garlic herb butter','Roasted vegetables']},
  {name:'Finish the child’s portion separately',time:'Cook + 3 min rest',
   text:'<strong>Do not serve medium-rare beef to a toddler.</strong> Put the reserved slice in a small skillet with a splash of water. Cover with a lid. Cook over medium heat, turning once. Insert a clean thermometer from the side. Once the center reaches <strong>at least {145°F|63°C}</strong>, move to a clean plate and <strong>rest at least 3 minutes</strong>. Trim fat, crust and gristle. Shred finely across the grain, moisten and cool. Mash soft vegetables alongside. Use the same temperature and rest for other higher-risk diners.',
   items:[],tools:['Reserved thick slice','Small skillet with lid and a splash of water','Clean thermometer, plate and utensils']}
];
