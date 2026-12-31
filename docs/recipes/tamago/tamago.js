'use strict';
const groups = [
  ['Egg salad', [
    ['eggs','8','8','large eggs','Use all 8 yolks and all 8 whites, two whole eggs per sandwich.'],
    ['kewpie','6 tbsp','90 ml','Kewpie mayonnaise without added MSG','Check the ingredients for monosodium glutamate.'],
    ['msg','¼ tsp','1 g','pure MSG (monosodium glutamate)','One level measure for the entire batch. Omit if your mayonnaise already contains added MSG.'],
    ['sugar','½ tsp','2 g','granulated sugar'],
    ['milk','Up to 2 tsp','Up to 10 ml','whole milk, only if needed'],
    ['salt','Up to ¼ tsp','Up to 1.5 g','fine sea salt, to taste','Wait until you have tasted the filling on the bread.'],
    ['pepper','2 pinches','2 pinches','finely ground white pepper, optional']
  ]],
  ['Soft milk bread', [
    ['bread','8 slices','8 slices','shokupan (Japanese milk bread)','Choose soft, fresh slices about ½ inch (1.3 cm) thick.'],
    ['butter','4 tsp','20 g','unsalted butter, softened']
  ]]
];
const steps = [
  {name:'Hard-boil the eggs',time:'15–18 min',
   text:'Already have eight chilled hard-boiled eggs? Start at step 3.<br>Use a pot wide enough for all 8 eggs in a single layer. Bring enough water to a boil to cover the eggs by {1 inch|2.5 cm}. Lower the cold eggs in gently with a slotted spoon. Once the water returns to a gentle boil, cook for <strong>11–12 minutes</strong>. Aim for completely firm yolks and whites. Meanwhile, fill a bowl with ice and water and set out the butter to soften.',
   items:['eggs'],tools:['Large pot','Slotted spoon','Timer','Large bowl of ice water','Butter for step 5']},
  {name:'Chill and peel',time:'10 min',
   text:'Transfer the eggs straight into the ice bath. Cool for about 10 minutes, adding more ice if needed. Tap and roll each egg gently, then peel from the wide end. Pat the eggs dry so the filling stays thick.',
   items:['eggs'],portions:{eggs:'8 hot hard-boiled eggs'},tools:['Ice bath','Slotted spoon','Clean towel']},
  {name:'Separate the yolks and whites',time:'5 min',
   text:'Halve the peeled eggs and check that the whites and yolks are firm. Press <strong>all 8 yolks</strong> through a fine sieve into a mixing bowl, or mash finely with a fork. Chop <strong>all 8 whites</strong> into tiny {⅛-inch|3 mm} pieces. Keep the chopped whites separate while you mash the yolks.',
   items:['eggs'],portions:{eggs:'8 chilled, peeled hard-boiled eggs'},tools:['Knife and cutting board','Fine sieve and spoon or fork','Mixing bowl']},
  {name:'Season the Kewpie',time:'3 min',
   text:'In a small bowl, stir {½ tsp|2 g} sugar into {6 tbsp|90 ml} Kewpie. <strong>Only if the mayo has no added MSG</strong>, mix in {¼ tsp|1 g} pure MSG for all four sandwiches.<br>Mash the seasoned mayo into the yolks until smooth, then gently fold in all the chopped whites. The filling should hold a soft mound. If it feels stiff, stir in milk {½ tsp|2.5 ml} at a time, up to {2 tsp|10 ml} total.',
   items:['kewpie','msg','sugar','milk'],tools:['Prepared yolks and chopped whites','Small bowl','Measuring spoons and spatula']},
  {name:'Taste and fill',time:'6 min',
   text:'For a toddler, set aside a spoonful before adding salt or pepper. Mash it smooth and serve in small spoonfuls with your child seated upright and supervised.<br>Taste a dab on the corner of a bread slice. If needed, add a pinch of salt, up to {¼ tsp|1.5 g} in all, and optional pepper. Keep the crusts on, or trim them now and save for breadcrumbs. Spread {½ tsp|2.5 g} softened butter on one side of each of the 8 slices. Divide the filling evenly among 4 buttered slices and spread to the edges. Top with the other 4 slices, butter side in.',
   items:['bread','butter','salt','pepper'],tools:['Prepared egg salad','Butter knife','Clean tasting spoon']},
  {name:'Rest and slice',time:'7 min',
   text:'Wrap each sandwich snugly and refrigerate for 5 minutes so the filling settles. Unwrap and gently saw each sandwich in half with a serrated knife. Wipe the blade between cuts.<br>Serve cold. For a packed lunch, use an insulated bag with ice packs to keep the sandwiches at {40°F|4°C} or colder. Refrigerate promptly and discard after more than 2 hours out of refrigeration, or 1 hour above {90°F|32°C}.',
   items:[],tools:['Four filled sandwiches','Food wrap','Serrated knife and board']}
];
