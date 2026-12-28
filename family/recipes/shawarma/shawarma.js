'use strict';
const groups = [
  ['Chicken and yogurt marinade', [
    ['chicken','1½ lb','680 g','boneless, skinless chicken thighs','Choose pieces of similar thickness. Unfold and trim excess fat before marinating.'],
    ['marinadeYogurt','¼ cup','60 g','plain whole-milk Greek yogurt, pasteurized','For the marinade only. Keep the yogurt for serving separate.'],
    ['oil','2 tbsp','30 ml','olive oil, divided','Use half for the marinade and half for searing.'],
    ['marinadeGarlic','3 cloves','3 cloves','garlic, minced for the marinade'],
    ['marinadeTurmeric','½ tsp','2.5 ml','ground turmeric for the chicken'],
    ['lemon','3 tbsp','45 ml','fresh lemon juice, divided','Use 1 tbsp (15 ml) for the chicken and reserve the rest for serving.'],
    ['cumin','2 tsp','10 ml','ground cumin'],
    ['coriander','1½ tsp','7.5 ml','ground coriander'],
    ['paprika','1 tsp','5 ml','regular paprika','Use the mild variety labeled “Paprika” on the jar.'],
    ['cinnamon','¼ tsp','1.25 ml','ground cinnamon']
  ]],
  ['Golden rice', [
    ['rice','1½ cups','285 g','white jasmine rice, dry','Use regular white jasmine rice. Brown and instant rice cook differently.'],
    ['onion','1 small','120 g','yellow onion, finely diced'],
    ['garlic','3','3','garlic cloves, finely grated for the rice'],
    ['turmeric','½ tsp','2.5 ml','ground turmeric for the rice'],
    ['stock','1¾ cups','415 ml','unsalted chicken stock']
  ]],
  ['For the table', [
    ['yogurt','½ cup','120 g','plain whole-milk yogurt, pasteurized, for serving'],
    ['redonion','¼ cup','30 g','thinly sliced red onion, optional'],
    ['tomato','1 medium','120 g','ripe tomato, diced'],
    ['cilantro','2 tbsp','30 ml','chopped cilantro'],
    ['season','','','Salt and hot sauce for adult plates, to taste']
  ]]
];
const steps = [
  {name:'Marinate the boneless thighs',icon:'moon',time:'4–8 hr',
   text:'In a shallow glass or food-grade plastic container, mix the Greek yogurt, minced garlic, cumin, coriander, {1 tsp|5 ml} regular paprika, turmeric, cinnamon and {1 tbsp|15 ml} oil. If cooking within 8 hours, add {1 tbsp|15 ml} lemon juice now. Otherwise, add it only in the last 30 minutes. Keep the remaining juice and serving yogurt separate. Coat both sides of the unfolded thighs and lay them flat. Cover tightly and <strong>refrigerate for 4–8 hours</strong> on the bottom shelf at {40°F|4°C} or below. Wash hands and utensils. Overnight is fine. For best texture, marinate no longer than 24 hours. Cook within 1–2 days of purchase or fridge thawing, including marinade time.',
   items:['chicken','marinadeYogurt','marinadeGarlic','cumin','coriander','paprika','marinadeTurmeric','cinnamon','oil','lemon'],portions:{oil:'{1 tbsp|15 ml} olive oil for the marinade',lemon:'{1 tbsp|15 ml} lemon juice for the marinade'},tools:['Shallow glass or food-grade plastic container with a tight lid']},
  {name:'Rinse the rice and brown the chicken',time:'8–10 min',
   text:'For the oven option, set the rack at level 3 of 5 from the bottom and preheat to {375°F|190°C}. After marinating, rinse the jasmine rice until the water runs nearly clear. Drain well without soaking. Heat the remaining {1 tbsp|15 ml} oil in a deep {12-inch|30 cm} skillet over medium-high. Scrape off excess yogurt and discard the used marinade. Lay the boneless thighs flat, smooth side down. Sear the smooth side until browned, about 6–8 minutes. Check thin pieces early and reduce heat if needed. Move to a plate. The chicken is still partly raw and will finish on the rice.',
   items:['rice','oil','chicken'],portions:{oil:'{1 tbsp|15 ml} olive oil for searing',chicken:'Marinated boneless thighs from step 1'},tools:['Fine sieve','Deep skillet with tight lid','Tongs and plate']},
  {name:'Toast the jasmine rice',time:'5 min',
   text:'Keep the golden drippings and wipe away any burnt spices. Turn the heat to medium. Soften the yellow onion for 3–4 minutes, stirring to loosen the browned bits. Stir in the garlic and turmeric for 20 seconds, then the drained rice for 1 minute. Each grain should glisten.',
   items:['onion','garlic','turmeric','rice'],portions:{rice:'Drained jasmine rice from step 2'},tools:['Wooden spoon']},
  {name:'Cover and finish the rice',time:'12–15 min or 18–22 min in oven',
   text:'Pour in {1¾ cups|415 ml} of stock and scrape up the browned bits. Bring to a steady simmer, level the rice and lay the thighs on top, browned side up. Add the plate juices, return to a simmer and cover tightly. On the stove, simmer on low for <strong>12–15 minutes</strong>. Or bake covered in an oven-safe skillet with an oven-safe lid at {375°F|190°C} for <strong>18–22 minutes</strong>. Keep covered until the first check at 12 minutes on the stove or 18 minutes in the oven. Wash hands, plate and tongs before making the toppings in step 5.',
   items:['stock','rice','chicken'],portions:{rice:'Toasted rice in the skillet',chicken:'Seared thighs and plate juices'},tools:['Tight-fitting lid']},
  {name:'Make two lemony toppings',time:'While it simmers',
   text:'From the clean serving yogurt, reserve a spoonful for your child. Stir {1 tbsp|15 ml} lemon juice into the rest. Toss the tomato and cilantro with the last {1 tbsp|15 ml} juice. Add the red onion if using and let the salad sit for 10 minutes.',
   items:['lemon','yogurt','redonion','tomato','cilantro'],portions:{lemon:'{2 tbsp|30 ml} lemon juice, half for each topping'},tools:['Two small bowls']},
  {name:'Check the centers, then rest',icon:'therm',time:'10 min',
   text:'Check that the thickest part of every thigh and the center of the rice reach <strong>{165°F|74°C}</strong>. If the rice is dry but firm, add {2 tbsp|30 ml} hot water. If needed, cover and continue on low heat or in the oven. Check every 2–3 minutes until both reach temperature and the rice is nearly tender. Use mitts for the hot handle. Remove from heat and rest covered for <strong>10 minutes</strong>.',
   items:['chicken','rice'],portions:{chicken:'Thighs in the skillet',rice:'Jasmine rice in the skillet'},tools:['Instant-read thermometer']},
  {name:'Fluff and serve',time:'3 min',
   text:'Lift the thighs onto a clean board. Fluff the rice. For your child, finely shred soft chicken across the grain and moisten a small scoop of rice with plain yogurt or water. Cool before serving. Slice the remaining chicken and serve over rice with the tomato salad, lemon yogurt, salt and hot sauce as desired.',
   items:['season'],tools:['Rested chicken and rice','Tomato salad, lemon yogurt and reserved plain yogurt','Clean board and fork']}
];
