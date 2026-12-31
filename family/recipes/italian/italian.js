'use strict';
const groups = [
  ['Bread & deli counter', [
    ['bread','4 slices','4 slices','white sandwich bread','Choose sturdy, regular white slices about ½ inch (1.3 cm) thick.'],
    ['cheese','2 thin slices (1½ oz)','2 thin slices (43 g)','mild provolone'],
    ['turkey','4 oz','113 g','thinly sliced roast turkey breast','Lower-sodium deli turkey works well.'],
    ['pepperoni','1 oz','28 g','sliced pepperoni']
  ]],
  ['Crunch & tang', [
    ['lettuce','1 cup','50 g','iceberg lettuce, measured after shredding'],
    ['tomato','½ small (1½ oz)','½ small (43 g)','firm Roma tomato'],
    ['peppers','1 tbsp','10 g','drained mild banana pepper rings'],
    ['onion','2 tbsp','15 g','red onion, measured after dicing']
  ]],
  ['Kewpie dressing', [
    ['mayo','1½ tbsp','22.5 ml','Kewpie mayonnaise with MSG','Look for monosodium glutamate on the label. No extra MSG needed.'],
    ['vinegar','1 tsp','5 ml','red wine vinegar'],
    ['oil','½ tsp','2.5 ml','extra-virgin olive oil'],
    ['herbs','½ tsp','0.5 g','dried Italian seasoning','Use a blend without salt.']
  ]]
];
const steps = [
  {name:'Start the dressing',time:'2 min',
   text:'Whisk {1½ tbsp|22.5 ml} Kewpie mayonnaise with {1 tsp|5 ml} red wine vinegar and {½ tsp|2.5 ml} olive oil in a large bowl. Rub {½ tsp|0.5 g} Italian seasoning between your fingers and stir it in. Let the herbs soften while you prep. <strong>The Kewpie already contains MSG.</strong> Skip extra MSG and salt.',
   items:['mayo','vinegar','oil','herbs'],tools:['Large mixing bowl','Whisk','Measuring spoons']},
  {name:'Set aside a mild portion',time:'3 min',
   text:'For a toddler, set aside part of one sandwich’s turkey, white bread and provolone before chopping the pepperoni. Heat the reserved deli turkey in a covered skillet with a splash of water until steaming hot, {165°F|74°C} in the center of the folded slices. Cool, shred finely across the grain and moisten with a few drops of the pan juices. Finely grate the cheese and cut the soft bread into small bites. Serve separately, with the child seated and supervised. Skip the pepperoni, raw onion, peppers and dressing.',
   items:['turkey','bread','cheese'],tools:['Small skillet with lid','Instant-read thermometer','Fine grater']},
  {name:'Lightly toast the bread',time:'3 min',
   text:'Toast the remaining white bread in batches just until the surfaces feel dry and the edges turn pale gold. Stand the slices on edge or cool on a rack so steam can escape. Keep the centers soft. While the bread cools, get the vegetables ready.',
   items:['bread'],tools:['Toaster','Cooling rack']},
  {name:'Chop and blot',time:'4 min',
   text:'Rinse and dry the vegetables before cutting. Use half the tomato. Scoop out the watery seed pockets and dice the flesh. Blot the tomato and drained banana peppers dry. Finely dice the onion. Chop the peppers, turkey and pepperoni into roughly {¼-inch|6 mm} pieces. Thinly shred the iceberg and keep it separate until the last toss.',
   items:['lettuce','tomato','peppers','turkey','pepperoni'],tools:['Cutting board','Sharp knife','Spoon','Clean towel']},
  {name:'Dress just before serving',time:'1 min',
   text:'Fold the chopped turkey, pepperoni, red onion, tomato and peppers into the dressing. Add the iceberg last and toss briefly. The dressing should cling to the pieces. If liquid pools at the bottom, lift out the filling with a slotted spoon.',
   items:['turkey','pepperoni','onion','tomato','peppers','lettuce','mayo','vinegar','oil','herbs'],tools:['Large mixing bowl','Slotted spoon']},
  {name:'Stack, slice and serve',time:'2 min',
   text:'Lay provolone on each bottom slice to protect the toast. Divide the filling evenly between the two sandwiches, leaving a narrow border. Top, press gently and saw diagonally with a serrated knife. Serve right away. For packed lunches, keep the filling, dressing, lettuce and bread separate until lunch. Keep perishables at {40°F|4°C} or colder. Discard after 2 hours out of refrigeration, or 1 hour above {90°F|32°C}.',
   items:['cheese','bread'],tools:['Serrated knife','Cutting board']}
];
