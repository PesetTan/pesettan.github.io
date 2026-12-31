'use strict';
const groups = [
  ['Crispy potatoes', [
    ['bacon','4 slices (4 oz)','4 slices (115 g)','smoked bacon','Use regular-cut bacon. The drippings are your cooking fat.'],
    ['potatoes','1 lb','450 g','Yukon Gold potatoes','Scrub well and leave the thin skins on.']
  ]],
  ['Eggs & toppings', [
    ['eggs','4','4','large eggs'],
    ['cheddar','½ cup','55 g','shredded sharp cheddar'],
    ['salsa','¼ cup','60 ml','mild fire-roasted tomato salsa','Choose a thick salsa with onion and chiles.']
  ]]
];
const steps = [
  {name:'Crisp the bacon',time:'8–10 min',
   text:'Lay the bacon in a cold {12-inch|30 cm} nonstick skillet. Cook over medium heat, turning as needed, until crisp. Meanwhile, dice the scrubbed potatoes into {½-inch|1.3 cm} cubes. Transfer the bacon to a paper towel. Take the pan off the heat and spoon off all but {1 tbsp|15 ml} of the drippings.',
   items:['bacon','potatoes'],tools:['{12-inch|30 cm} nonstick skillet with lid','Tongs','Paper towel','Knife and board']},
  {name:'Soften the potatoes',time:'6–8 min',
   text:'Toss the potatoes in the warm drippings. Carefully pour {¼ cup|60 ml} water over the potatoes, cover and return to medium heat. Steam until a fork slides into the centers. If the pan dries out while they are still firm, add a spoonful of water and cover for another minute. For a toddler, set aside a few soft cubes now and mash them.',
   items:['potatoes'],tools:['Lid','Measuring cup','Fork']},
  {name:'Brown the edges',time:'5–7 min',
   text:'Uncover and let the water evaporate. Spread the potatoes in one layer. When you hear a sizzle, leave them alone for 3 minutes so a crust can form. Turn and brown the other side. Crumble the bacon while you wait.',
   items:['potatoes','bacon'],tools:['Silicone spatula']},
  {name:'Nestle in the eggs',time:'6–8 min',
   text:'Turn the heat to low. Make four shallow wells in the potatoes and crack an egg into each. Sprinkle the cheddar around the eggs. Cover and cook until the whites and yolks are firm. Check the thickest part of the egg mixture for {160°F|71°C}, keeping the thermometer tip off the pan. If needed, cover and check again in a minute.',
   items:['eggs','cheddar'],tools:['Lid','Instant-read thermometer']},
  {name:'Finish with salsa and bacon',time:'1 min',
   text:'Take the skillet off the heat. For a toddler, mash some fully cooked egg with the reserved potatoes. Cool and serve in small, soft bites without bacon or salsa. For everyone else, scatter the bacon on top and spoon the salsa beside the eggs so the potatoes stay crisp. Refrigerate leftovers in a shallow container within 2 hours, or 1 hour above {90°F|32°C}. Reheat to {165°F|74°C}.',
   items:['bacon','salsa','eggs','potatoes'],tools:['Serving spoon']}
];
