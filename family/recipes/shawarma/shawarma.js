'use strict';
const groups = [
  ['Chicken and yogurt marinade', [
    ['chicken','1½ lb','680 g','boneless, skinless chicken thighs','Choose pieces of similar thickness. Unfold and trim excess fat before marinating.'],
    ['chickenSalt','¾ tsp','4.5 g','fine sea salt for the chicken','Spread this amount over both sides of all the thighs before marinating.'],
    ['marinadeYogurt','¼ cup','60 g','plain whole-milk Greek yogurt, pasteurized','For the marinade only. Keep the yogurt for serving separate.'],
    ['oil','2 tbsp','30 ml','olive oil, divided','Use half for the marinade and half for searing.'],
    ['marinadeGarlic','3 cloves','3 cloves','garlic, minced for the marinade'],
    ['marinadeTurmeric','½ tsp','2.5 ml','ground turmeric for the chicken'],
    ['marinadeLemon','1 tbsp','15 ml','fresh lemon juice for the marinade'],
    ['cumin','2 tsp','10 ml','ground cumin for the chicken'],
    ['coriander','1½ tsp','7.5 ml','ground coriander'],
    ['paprika','1 tsp','5 ml','regular paprika','Use the mild variety labeled “Paprika” on the jar.'],
    ['cinnamon','¼ tsp','1.25 ml','ground cinnamon']
  ]],
  ['Garlic yogurt sauce · double batch', [
    ['yogurt','1 cup','240 g','plain whole-milk Greek yogurt, pasteurized','Use fresh yogurt kept separate from the raw chicken.'],
    ['sauceLemon','2 tbsp','30 ml','fresh lemon juice'],
    ['sauceGarlic','2 small cloves','2 small cloves','garlic, finely grated'],
    ['sauceOil','2 tsp','10 ml','extra-virgin olive oil'],
    ['sauceSalt','¼ tsp','1.5 g','fine sea salt for the sauce'],
    ['sauceCumin','½ tsp','2.5 ml','ground cumin for the sauce'],
    ['sauceWater','2–4 tsp','10–20 ml','cold water, only if needed to thin'],
    ['plainYogurt','1 tbsp','15 g','extra plain Greek yogurt for the toddler plate, optional']
  ]],
  ['Golden rice', [
    ['rice','1½ cups','285 g','white jasmine rice, dry','Use regular white jasmine rice. Brown and instant rice cook differently.'],
    ['onion','1 small','120 g','yellow onion, finely diced'],
    ['garlic','3','3','garlic cloves, finely grated for the rice'],
    ['turmeric','½ tsp','2.5 ml','ground turmeric for the rice'],
    ['riceCumin','½ tsp','2.5 ml','ground cumin for the rice'],
    ['stock','1¾ cups','415 ml','unsalted chicken stock'],
    ['riceSalt','½ tsp','3 g','fine sea salt for the rice','Omit if using stock with added salt.']
  ]],
  ['Tomato salad and serving', [
    ['saladLemon','1 tbsp','15 ml','fresh lemon juice for the salad'],
    ['redonion','¼ cup','30 g','thinly sliced red onion, optional'],
    ['tomato','1 medium','120 g','ripe tomato, diced'],
    ['cilantro','2 tbsp','30 ml','chopped cilantro'],
    ['season','','','Extra salt and hot sauce for adult plates, optional']
  ]]
];
const steps = [
  {name:'Marinate the boneless thighs',icon:'moon',time:'4–8 hr',
   text:'In a shallow glass or food-grade plastic container, mix {¼ cup|60 g} Greek yogurt, minced garlic, {2 tsp|10 ml} cumin, coriander, {1 tsp|5 ml} regular paprika, turmeric, cinnamon and {1 tbsp|15 ml} oil. If cooking within 8 hours, add {1 tbsp|15 ml} lemon juice now. Otherwise, add it only in the last 30 minutes. Keep the topping ingredients separate. Sprinkle <strong>{¾ tsp|4.5 g} fine sea salt total</strong> evenly over both sides of the unfolded thighs. Coat with the marinade and lay flat. Cover tightly and <strong>refrigerate for 4–8 hours</strong> on the bottom shelf at {40°F|4°C} or below. Wash hands and utensils. Overnight is fine. For best texture, marinate no longer than 24 hours. Cook within 1–2 days of purchase or fridge thawing, including marinade time.',
   items:['chicken','chickenSalt','marinadeYogurt','marinadeGarlic','cumin','coriander','paprika','marinadeTurmeric','cinnamon','oil','marinadeLemon'],portions:{oil:'{1 tbsp|15 ml} olive oil for the marinade'},tools:['Shallow glass or food-grade plastic container with a tight lid']},
  {name:'Make the garlic yogurt sauce',time:'5 min + 30 min chill',
   text:'While the chicken is in the fridge, set aside an extra {1 tbsp|15 g} of plain yogurt for your child. In a clean bowl, whisk <strong>{1 cup|240 g} fresh Greek yogurt</strong> with {2 tbsp|30 ml} lemon juice, 2 small finely grated garlic cloves, {2 tsp|10 ml} extra-virgin olive oil, {¼ tsp|1.5 g} fine sea salt and {½ tsp|2.5 ml} ground cumin. For a thinner drizzle, whisk in {2–4 tsp|10–20 ml} cold water a little at a time. Cover both bowls and <strong>refrigerate for at least 30 minutes</strong> while you cook. Start step 3 now.',
   items:['yogurt','sauceLemon','sauceGarlic','sauceOil','sauceSalt','sauceCumin','sauceWater','plainYogurt'],tools:['Two clean bowls with covers','Fine grater and whisk']},
  {name:'Rinse the rice and brown the chicken',time:'8–10 min',
   text:'For the oven option, set the rack at level 3 of 5 from the bottom and preheat to {375°F|190°C}. After marinating, rinse the jasmine rice until the water runs nearly clear. Drain well without soaking. Heat {1 tbsp|15 ml} olive oil in a deep {12-inch|30 cm} skillet over medium-high. Lift the thighs out and let excess marinade drip off, leaving a thin layer of spiced yogurt. Discard the used marinade. Lay the boneless thighs flat, smooth side down. Sear the smooth side until browned, about 6–8 minutes. Check thin pieces early and reduce heat if needed. Move to a plate. The chicken is still partly raw and will finish on the rice.',
   items:['rice','oil','chicken'],portions:{oil:'{1 tbsp|15 ml} olive oil for searing',chicken:'Marinated boneless thighs from step 1'},tools:['Fine sieve','Deep skillet with tight lid','Tongs and plate']},
  {name:'Toast the spices and jasmine rice',time:'5 min',
   text:'Keep the golden drippings and wipe away any burnt spices. Turn the heat to medium. Soften the yellow onion for 3–4 minutes, stirring to loosen the browned bits. Stir in the garlic, turmeric and <strong>{½ tsp|2.5 ml} ground cumin</strong>. Cook for about 20 seconds, just until fragrant. Add the drained rice and stir for 1 minute to coat each grain in the spiced drippings.',
   items:['onion','garlic','turmeric','riceCumin','rice'],portions:{rice:'Drained jasmine rice from step 3'},tools:['Wooden spoon']},
  {name:'Cover and finish the rice',time:'12–15 min or 18–22 min in oven',
   text:'Dissolve <strong>{½ tsp|3 g} fine sea salt</strong> in {1¾ cups|415 ml} unsalted chicken stock. If your stock is already salted, skip the rice salt. Pour in the stock and scrape up the browned bits. Bring to a steady simmer, level the rice and lay the thighs on top, browned side up. Add the plate juices, return to a simmer and cover tightly. On the stove, simmer on low for <strong>12–15 minutes</strong>. Or bake covered in an oven-safe skillet with an oven-safe lid at {375°F|190°C} for <strong>18–22 minutes</strong>. Keep covered until the first check at 12 minutes on the stove or 18 minutes in the oven. Wash hands, plate and tongs before making the salad in step 6.',
   items:['stock','riceSalt','rice','chicken'],portions:{rice:'Toasted rice in the skillet',chicken:'Seared thighs and plate juices'},tools:['Tight-fitting lid']},
  {name:'Toss the tomato salad',time:'While it simmers',
   text:'Dice the tomato and toss with the chopped cilantro and {1 tbsp|15 ml} lemon juice. Add the thinly sliced red onion if using. Let the salad sit for 10 minutes while the rice cooks.',
   items:['tomato','cilantro','saladLemon','redonion'],tools:['Clean cutting board and knife','Small bowl']},
  {name:'Check the centers, then rest',icon:'therm',time:'10 min',
   text:'Check that the thickest part of every thigh and the center of the rice reach <strong>{165°F|74°C}</strong>. If the rice is dry but firm, add {2 tbsp|30 ml} hot water. If needed, cover and continue on low heat or in the oven. Check every 2–3 minutes until both reach temperature and the rice is nearly tender. Use mitts for the hot handle. Remove from heat and rest covered for <strong>10 minutes</strong>.',
   items:['chicken','rice'],portions:{chicken:'Thighs in the skillet',rice:'Jasmine rice in the skillet'},tools:['Instant-read thermometer']},
  {name:'Fluff and serve',time:'3 min',
   text:'Lift the thighs onto a clean board. Fluff the rice. For your child, finely shred soft chicken across the grain and moisten a small scoop of rice with the reserved plain yogurt or water. Cool before serving. Slice the remaining chicken and arrange it over the rice. Drizzle the chilled garlic yogurt sauce over the chicken and pass the rest at the table. Add the tomato salad. Taste before adding extra salt or hot sauce to adult plates.',
   items:['season'],tools:['Rested chicken and rice','Chilled garlic yogurt sauce and reserved plain yogurt from step 2','Tomato salad from step 6','Clean board and fork']}
];
