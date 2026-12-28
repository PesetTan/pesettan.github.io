'use strict';
const groups = [
  ['Shawarma chicken', [
    ['chicken','1½ lb','680 g','boneless, skinless chicken thighs','Choose four similar pieces and trim excess fat.'],
    ['oil','2 tbsp','30 ml','olive oil, divided'],
    ['lemon','3 tbsp','45 ml','fresh lemon juice, divided','About one large lemon.'],
    ['cumin','2 tsp','10 ml','ground cumin'],
    ['coriander','1½ tsp','7.5 ml','ground coriander'],
    ['paprika','1 tsp','5 ml','sweet smoked paprika'],
    ['cinnamon','¼ tsp','1.25 ml','ground cinnamon']
  ]],
  ['Golden rice', [
    ['rice','1½ cups','285 g','white jasmine rice, dry','Use regular white jasmine rice. Brown and instant rice cook differently.'],
    ['onion','1 small','120 g','yellow onion, finely diced'],
    ['garlic','3','3','garlic cloves, finely grated'],
    ['turmeric','½ tsp','2.5 ml','ground turmeric'],
    ['stock','1¾ cups','415 ml','unsalted chicken stock']
  ]],
  ['For the table', [
    ['yogurt','½ cup','120 g','plain whole-milk yogurt, pasteurized'],
    ['redonion','¼ cup','30 g','thinly sliced red onion, optional'],
    ['tomato','1 medium','120 g','ripe tomato, diced'],
    ['cilantro','2 tbsp','30 ml','chopped cilantro'],
    ['season','','','Salt and hot sauce for adult plates, to taste']
  ]]
];
const steps = [
  {name:'Mix the spices and lemon',time:'10 min',
   text:'Stir the cumin, coriander, paprika and cinnamon with {1 tbsp|15 ml} each of oil and lemon juice. Pat the thighs dry, unfold them and rub all over with the paste. Wash hands and utensils. Rinse the jasmine rice in a fine sieve until the water runs nearly clear. Drain thoroughly without soaking.',
   items:['chicken','oil','lemon','cumin','coriander','paprika','cinnamon','rice'],tools:['Mixing bowl','Fine sieve']},
  {name:'Brown the chicken on one side',time:'6–8 min',
   text:'Heat the remaining {1 tbsp|15 ml} oil in a deep {12-inch|30 cm} skillet over medium-high. Lay the thighs smooth side down. Leave them until deep brown and easy to lift, lowering the heat if the spices start to scorch. Transfer to a plate. The chicken will finish cooking over the rice.',
   items:['oil','chicken'],tools:['Deep skillet with tight lid','Tongs and plate']},
  {name:'Toast the jasmine rice',time:'5 min',
   text:'Keep the golden drippings and wipe away any burnt spices. Turn the heat to medium. Soften the yellow onion for 3–4 minutes, stirring to loosen the browned bits. Stir in the garlic and turmeric for 20 seconds, then the drained rice for 1 minute. Each grain should glisten.',
   items:['onion','garlic','turmeric','rice'],tools:['Wooden spoon']},
  {name:'Cover and simmer',time:'12–15 min',
   text:'Pour in {1¾ cups|415 ml} of stock and scrape up the browned bits. Bring to a steady simmer, level the rice and lay the thighs on top, browned side up. Add the plate juices and cover tightly. Simmer on low for <strong>12–15 minutes</strong>. Keep the lid on for the first 12 minutes. Wash the plate and tongs. Make the toppings while it cooks.',
   items:['stock','rice','chicken'],tools:['Tight-fitting lid']},
  {name:'Make two lemony toppings',time:'While it simmers',
   text:'Set aside a spoonful of plain yogurt for your child. Stir {1 tbsp|15 ml} lemon juice into the rest. Toss the tomato and cilantro with the last {1 tbsp|15 ml} juice. Add the red onion if using and let the salad sit for 10 minutes.',
   items:['lemon','yogurt','redonion','tomato','cilantro'],tools:['Two small bowls']},
  {name:'Check the centers, then rest',icon:'therm',time:'10 min',
   text:'Check that the thickest part of every thigh and the center of the rice reach <strong>{165°F|74°C}</strong>. If needed, cover and cook on low in 2-minute intervals. If the rice is dry but still firm, add {2 tbsp|30 ml} hot water. Once both reach temperature and the rice is nearly tender, take the pan off the heat and rest it covered for <strong>10 minutes</strong>.',
   items:['chicken','rice'],tools:['Instant-read thermometer']},
  {name:'Fluff and serve',time:'3 min',
   text:'Lift the thighs onto a clean board. Fluff the rice. For your child, finely shred soft chicken across the grain and moisten a small scoop of rice with plain yogurt or water. Cool before serving. Slice the remaining chicken and serve over rice with the tomato salad, lemon yogurt, salt and hot sauce as desired.',
   items:['chicken','rice','yogurt','tomato','redonion','cilantro','season'],tools:['Clean board and fork']}
];
