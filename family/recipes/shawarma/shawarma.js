'use strict';
const groups = [
  ['Chicken and yogurt marinade', [
    ['chicken','1½ lb','680 g','boneless, skinless chicken thighs','Choose pieces of similar thickness. Unfold and trim excess fat before marinating.'],
    ['marinadeYogurt','¼ cup','60 g','plain whole-milk Greek yogurt, pasteurized','For the marinade only. Keep the yogurt for serving separate.'],
    ['oil','2 tbsp','30 ml','olive oil, divided','Use half for the marinade and half for searing.'],
    ['marinadeGarlic','3 cloves','3 cloves','garlic, minced'],
    ['marinadeTurmeric','½ tsp','2.5 ml','ground turmeric for the chicken'],
    ['lemon','3 tbsp','45 ml','fresh lemon juice, divided','Use 1 tbsp (15 ml) for the chicken and reserve the rest for serving.'],
    ['cumin','2 tsp','10 ml','ground cumin'],
    ['coriander','1½ tsp','7.5 ml','ground coriander'],
    ['paprika','1 tsp','5 ml','sweet smoked paprika'],
    ['cinnamon','¼ tsp','1.25 ml','ground cinnamon']
  ]],
  ['Golden rice', [
    ['rice','1½ cups','285 g','white jasmine rice, dry','Use regular white jasmine rice. Brown and instant rice cook differently.'],
    ['onion','1 small','120 g','yellow onion, finely diced'],
    ['garlic','3','3','garlic cloves, finely grated'],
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
   text:'Mix the Greek yogurt, minced garlic, cumin, coriander, paprika, turmeric, cinnamon and {1 tbsp|15 ml} oil. Add {1 tbsp|15 ml} lemon juice now, or in the last 30 minutes if marinating overnight. Keep the remaining juice and serving yogurt separate. Coat the thighs, cover and <strong>refrigerate for 4–8 hours</strong> or overnight. Wash hands and utensils.',
   items:['chicken','marinadeYogurt','marinadeGarlic','cumin','coriander','paprika','marinadeTurmeric','cinnamon','oil','lemon'],tools:['Covered bowl or resealable food bag']},
  {name:'Rinse the rice and brown the chicken',time:'8–10 min',
   text:'When ready to cook, rinse the jasmine rice until the water runs nearly clear. Drain well without soaking. Heat the remaining {1 tbsp|15 ml} oil in a deep {12-inch|30 cm} skillet over medium-high. Scrape off excess yogurt and discard the used marinade. Lay the boneless thighs flat, smooth side down. Sear until browned, about 6–8 minutes. Check thin pieces early and reduce heat if needed. Transfer to a plate. The chicken will finish cooking on the rice.',
   items:['rice','oil','chicken'],tools:['Fine sieve','Deep skillet with tight lid','Tongs and plate']},
  {name:'Toast the jasmine rice',time:'5 min',
   text:'Keep the golden drippings and wipe away any burnt spices. Turn the heat to medium. Soften the yellow onion for 3–4 minutes, stirring to loosen the browned bits. Stir in the garlic and turmeric for 20 seconds, then the drained rice for 1 minute. Each grain should glisten.',
   items:['onion','garlic','turmeric','rice'],tools:['Wooden spoon']},
  {name:'Cover and simmer',time:'12–15 min',
   text:'Pour in {1¾ cups|415 ml} of stock and scrape up the browned bits. Bring to a steady simmer, level the rice and lay the thighs on top, browned side up. Add the plate juices and cover tightly. Simmer on low for <strong>12–15 minutes</strong>. Keep the lid on for the first 12 minutes. Wash the plate and tongs. Make the toppings while it cooks.',
   items:['stock','rice','chicken'],tools:['Tight-fitting lid']},
  {name:'Make two lemony toppings',time:'While it simmers',
   text:'From the clean serving yogurt, reserve a spoonful for your child. Stir {1 tbsp|15 ml} lemon juice into the rest. Toss the tomato and cilantro with the last {1 tbsp|15 ml} juice. Add the red onion if using and let the salad sit for 10 minutes.',
   items:['lemon','yogurt','redonion','tomato','cilantro'],tools:['Two small bowls']},
  {name:'Check the centers, then rest',icon:'therm',time:'10 min',
   text:'Check that the thickest part of every thigh and the center of the rice reach <strong>{165°F|74°C}</strong>. If needed, cover and cook on low in 2-minute intervals. If the rice is dry but still firm, add {2 tbsp|30 ml} hot water. Once both reach temperature and the rice is nearly tender, take the pan off the heat and rest it covered for <strong>10 minutes</strong>.',
   items:['chicken','rice'],tools:['Instant-read thermometer']},
  {name:'Fluff and serve',time:'3 min',
   text:'Lift the thighs onto a clean board. Fluff the rice. For your child, finely shred soft chicken across the grain and moisten a small scoop of rice with plain yogurt or water. Cool before serving. Slice the remaining chicken and serve over rice with the tomato salad, lemon yogurt, salt and hot sauce as desired.',
   items:['chicken','rice','yogurt','tomato','redonion','cilantro','season'],tools:['Clean board and fork']}
];
