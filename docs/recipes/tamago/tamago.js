'use strict';
const groups = [
  ['Egg salad', [
    ['eggs','5','5','large eggs','Use all 5 yolks and 3 whites. Save the other 2 cooked whites for another meal.'],
    ['kewpie','3 tbsp','45 ml','Kewpie mayonnaise without added MSG','Check the ingredients for monosodium glutamate.'],
    ['msg','⅛ tsp','0.5 g','pure MSG (monosodium glutamate)','One level measure for the entire batch. Omit if your mayonnaise already contains added MSG.'],
    ['sugar','¼ tsp','1 g','granulated sugar'],
    ['milk','Up to 1 tsp','Up to 5 ml','whole milk, only if needed'],
    ['salt','Up to ⅛ tsp','Up to 0.75 g','fine sea salt, to taste','Wait until you have tasted the filling on the bread.'],
    ['pepper','1 pinch','1 pinch','finely ground white pepper, optional']
  ]],
  ['Soft milk bread', [
    ['bread','4 slices','4 slices','shokupan (Japanese milk bread)','Choose soft, fresh slices about ½ inch (1.3 cm) thick.'],
    ['butter','2 tsp','10 g','unsalted butter, softened']
  ]]
];
const steps = [
  {name:'Hard-boil the eggs',time:'15–18 min',
   text:'Already have five chilled hard-boiled eggs? Start at step 3.<br>Bring enough water to a boil to cover the eggs by {1 inch|2.5 cm}. Lower the cold eggs in gently with a slotted spoon. Keep the water at a gentle boil for <strong>11–12 minutes</strong>. Aim for completely firm yolks and whites. Meanwhile, fill a bowl with ice and water and set out the butter to soften.',
   items:['eggs'],tools:['Medium saucepan','Slotted spoon','Timer','Large bowl of ice water','Butter for step 5']},
  {name:'Chill and peel',time:'10 min',
   text:'Transfer the eggs straight into the ice bath. Cool for about 10 minutes, adding more ice if needed. Tap and roll each egg gently, then peel from the wide end. Pat the eggs dry so the filling stays thick.',
   items:['eggs'],portions:{eggs:'5 hot hard-boiled eggs'},tools:['Ice bath','Slotted spoon','Clean towel']},
  {name:'Separate the yolks and whites',time:'5 min',
   text:'Halve the peeled eggs and check that the whites and yolks are firm. Press <strong>all 5 yolks</strong> through a fine sieve into a mixing bowl, or mash finely with a fork. Chop <strong>3 whole whites</strong> into tiny {⅛-inch|3 mm} pieces. Refrigerate the other 2 cooked whites in a covered container for another meal.',
   items:['eggs'],portions:{eggs:'5 chilled, peeled hard-boiled eggs'},tools:['Knife and cutting board','Fine sieve and spoon or fork','Mixing bowl','Lidded container']},
  {name:'Season the Kewpie',time:'3 min',
   text:'In a small bowl, stir <strong>{⅛ tsp|0.5 g} pure MSG</strong> and {¼ tsp|1 g} sugar into {3 tbsp|45 ml} Kewpie. That is the full MSG amount for both sandwiches. Skip the extra MSG if the mayonnaise already contains it.<br>Blend the seasoned mayo into the yolks, then fold in the chopped whites. The filling should hold a soft mound. If it feels stiff, stir in milk {½ tsp|2.5 ml} at a time, up to {1 tsp|5 ml} total.',
   items:['kewpie','msg','sugar','milk'],tools:['Prepared yolks and chopped whites','Small bowl','Measuring spoons and spatula']},
  {name:'Taste and fill',time:'4 min',
   text:'For a toddler, set aside a spoonful before adding salt or pepper. Mash it smooth and serve in small spoonfuls with your child seated upright and supervised.<br>Taste a dab on the corner of a bread slice. If needed, add a pinch of salt, up to {⅛ tsp|0.75 g} in all, and optional pepper. Spread a thin layer of butter on one side of each of the 4 slices. Divide the salad between two buttered faces, spreading it to the edges. Close with the remaining slices, butter side in.',
   items:['bread','butter','salt','pepper'],tools:['Prepared egg salad','Butter knife','Clean tasting spoon']},
  {name:'Rest, trim and slice',time:'5–7 min',
   text:'Wrap each sandwich snugly and refrigerate for 5 minutes so the filling settles. Unwrap, trim the crusts and gently saw each sandwich in half with a serrated knife. Wipe the blade between cuts.<br>Serve cold. For a packed lunch, use an insulated bag with ice packs to keep the sandwiches at {40°F|4°C} or colder. Refrigerate promptly and discard after more than 2 hours out of refrigeration, or 1 hour above {90°F|32°C}.',
   items:[],tools:['Two filled sandwiches','Food wrap','Serrated knife and board']}
];
