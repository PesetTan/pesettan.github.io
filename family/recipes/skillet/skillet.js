'use strict';
const groups = [
  ['Crispy potatoes', [
    ['bacon','4 slices (4 oz)','4 slices (115 g)','smoked bacon','Use regular-cut bacon. The drippings are your cooking fat.'],
    ['potatoes','1 lb','450 g','Yukon Gold potatoes','Scrub well and leave the thin skins on.']
  ]],
  ['Southwest seasoning', [
    ['paprika','½ tsp','2.5 ml','mild smoked paprika'],
    ['cumin','½ tsp','2.5 ml','ground cumin'],
    ['garlic','¼ tsp','1.25 ml','garlic powder'],
    ['onion','¼ tsp','1.25 ml','onion powder'],
    ['pepper','⅛ tsp','0.6 ml','ground black pepper'],
    ['salt','Up to ⅛ tsp','Up to 0.75 g','fine salt, only if needed','Keep separate and taste with the bacon and cheddar before adding.']
  ]],
  ['Eggs & cheese', [
    ['eggs','4','4','large eggs'],
    ['cheddar','½ cup','55 g','shredded sharp cheddar']
  ]]
];
const steps = [
  {name:'Crisp the bacon',time:'8–10 min',
   text:'Lay the bacon in a cold {12-inch|30 cm} nonstick skillet. Cook over medium heat, turning as needed, until crisp. Meanwhile, dice the scrubbed potatoes into {½-inch|1.3 cm} cubes. Transfer the bacon to a paper towel. Take the pan off the heat and spoon off all but {1 tbsp|15 ml} of the drippings.',
   items:['bacon','potatoes'],tools:['{12-inch|30 cm} nonstick skillet with lid','Tongs','Paper towel','Knife and board']},
  {name:'Soften the potatoes',time:'6–8 min',
   text:'Toss the potatoes in the warm drippings. Carefully pour {¼ cup|60 ml} water over the potatoes, cover and return to medium heat. Steam until a fork slides into the centers. If the pan dries out while they are still firm, add a spoonful of water and cover for another minute. For a toddler, set aside a few soft cubes before browning and seasoning.',
   items:['potatoes'],tools:['Lid','Measuring cup','Fork']},
  {name:'Brown and season the potatoes',time:'6–8 min',
   text:'Uncover and let the water evaporate. Spread the potatoes in one layer. When you hear a sizzle, leave them alone for 3 minutes so a crust can form. Turn and brown the other side. While the potatoes brown, crumble the bacon. In a small bowl, mix {½ tsp|2.5 ml} each of smoked paprika and cumin, {¼ tsp|1.25 ml} each of garlic and onion powder, and {⅛ tsp|0.6 ml} black pepper.<br>Once the edges are golden, reduce the heat to low. Sprinkle the blend over the potatoes and toss in the bacon drippings for <strong>30–60 seconds</strong>, just until fragrant.',
   items:['potatoes','bacon','paprika','cumin','garlic','onion','pepper'],tools:['Small bowl','Measuring spoons','Silicone spatula']},
  {name:'Nestle in the eggs',time:'6–8 min',
   text:'Keep the heat low. Make four shallow wells in the potatoes and crack an egg into each. Sprinkle the cheddar around the eggs. Cover and cook until the whites and yolks are firm. Check the thickest part of the egg mixture for {160°F|71°C}, keeping the thermometer tip off the pan. If needed, cover and check again in a minute.',
   items:['eggs','cheddar'],tools:['Lid','Instant-read thermometer']},
  {name:'Finish with crisp bacon',time:'1 min',
   text:'Take the skillet off the heat. For a toddler, mash some fully cooked egg with the reserved potatoes. Let cool and serve in small, soft bites without crisp bacon or extra salt. For everyone else, scatter the bacon on top. Taste a potato with bacon and cheddar before adding any salt. Use up to {⅛ tsp|0.75 g} fine salt for the entire pan, only if needed. Refrigerate leftovers in a shallow container within 2 hours, or 1 hour above {90°F|32°C}. Reheat to {165°F|74°C}.',
   items:['bacon','salt','eggs','potatoes'],tools:['Serving spoon']}
];
