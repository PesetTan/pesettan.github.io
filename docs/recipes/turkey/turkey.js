'use strict';
const groups = [
  ['Mini meatloaves', [
    ['panko','½ cup','30 g','plain panko breadcrumbs'],
    ['milk','3 tbsp','45 ml','whole milk'],
    ['zucchini','1 small','1 small','zucchini','Finely grate and squeeze to get about ½ cup (75 g).'],
    ['egg','1','1','large egg, beaten'],
    ['onion','2 tbsp','30 ml','finely grated onion'],
    ['garlic','1','1','garlic clove, finely grated'],
    ['paprika','½ tsp','2.5 ml','regular paprika','Use the mild variety labeled “Paprika” on the jar.'],
    ['turkey','1¼ lb','567 g','ground turkey, 93% lean']
  ]],
  ['Tomato glaze', [
    ['paste','3 tbsp','45 ml','no-salt-added tomato paste'],
    ['apple','2 tbsp','30 ml','smooth unsweetened applesauce'],
    ['vinegar','1 tsp','5 ml','apple cider vinegar'],
    ['water','1 tbsp','15 ml','water']
  ]],
  ['Baked sweet potato mash', [
    ['potato','1½ lb','680 g','orange sweet potatoes','Weigh before peeling. Cut into 1-inch (2.5 cm) cubes.'],
    ['butter','1 tbsp','14 g','unsalted butter'],
    ['sugar','1 tbsp','13 g','packed light brown sugar'],
    ['marshmallows','½ cup','25 g','mini marshmallows','For the adult portions only.'],
    ['season','','','Salt and black pepper for the adults, to taste']
  ]]
];
const steps = [
  {name:'Heat the oven and prep the potatoes',icon:'therm',time:'10 min',
   text:'Set the rack at <strong>level 3 of 5</strong> from the bottom. Heat to <strong>{375°F|190°C}</strong>. Line a rimmed sheet pan with parchment. Peel the sweet potatoes, cut into {1-inch|2.5 cm} cubes and cover with cold water in a saucepan. Leave the heat off for now.',
   items:['potato'],tools:['Rimmed sheet pan and parchment','Medium saucepan']},
  {name:'Soak the crumbs and mix the glaze',time:'5 min',
   text:'Soak the panko in the milk for 5 minutes. Meanwhile, stir the tomato paste, applesauce, vinegar and water together in a small bowl. Gently squeeze the grated zucchini in a clean towel to remove excess water. Use {½ cup|75 g} after squeezing.',
   items:['panko','milk','paste','apple','vinegar','water','zucchini'],tools:['Two bowls and a clean towel']},
  {name:'Shape eight small loaves',time:'8 min',
   text:'Mix the egg, zucchini, onion, garlic and {½ tsp|2.5 ml} regular paprika into the soaked crumbs. Fold in the turkey just until combined. With damp hands, shape <strong>8 equal ovals</strong> about {1 inch|2.5 cm} thick. Space them apart on the pan. Wash hands and tools after handling raw turkey.',
   items:['egg','onion','garlic','paprika','turkey'],tools:['Soaked crumbs and grated zucchini']},
  {name:'Glaze and bake',time:'20–28 min',
   text:'Divide the glaze among all 8 loaves, spreading it thinly. Discard any leftover glaze that touched raw turkey. Bake on the middle rack for <strong>20–28 minutes</strong>. Set a timer for 20 minutes. Start the potatoes as soon as the loaves go in. Leave the oven on for the mash.',
   items:[],tools:['Prepared tomato glaze']},
  {name:'Mash and stir in the brown sugar',time:'While baking',
   text:'Bring the potatoes to a boil, then simmer for 12–15 minutes until very soft. Check the turkey at the 20-minute timer even if the potatoes need longer.<br>Reserve a little cooking water and drain well. Mash with {1 tbsp|14 g} butter, adding just enough cooking water for a smooth, thick mash. <strong>Set aside plain mash for your toddler in a separate bowl.</strong> Stir {1 tbsp|13 g} packed light brown sugar into the remaining hot mash until the grains dissolve. Cover to keep warm.',
   items:['butter','sugar'],tools:['Prepared sweet potatoes','Colander and masher','Small bowl for plain mash','Measuring spoon']},
  {name:'Check each loaf and let it rest',time:'At 20 min',
   text:'Insert a clean thermometer sideways into the center of each loaf. Transfer those at <strong>{165°F|74°C}</strong> to a clean plate. Keep baking the rest, checking every 2–3 minutes with a clean thermometer. When all the loaves are out, loosely tent with foil and rest for at least 5 minutes while the mash bakes.',
   items:[],tools:['Instant-read thermometer','Clean plate and foil']},
  {name:'Toast the marshmallows',time:'7–10 min',
   text:'Spoon the hot, sweetened mash into a {1-quart|1-liter} oven-safe dish. If using an {8 × 11-inch|20 × 28 cm} baking dish, mound the mash at one end so it stays thick. Scatter {½ cup|25 g} mini marshmallows over the top.<br>Bake uncovered at <strong>{375°F|190°C} on rack 3 of 5</strong> for about <strong>7–10 minutes</strong>. Start checking at 5 minutes and remove as soon as the marshmallows puff and turn light golden. Let the hot topping cool briefly before serving.',
   items:['marshmallows'],tools:['Hot brown sugar mash','Oven-safe baking dish','Oven mitts']},
  {name:'Serve the meatloaves and mash',time:'3 min',
   text:'For a toddler, remove firm edges and finely crumble the cooked turkey. Moisten with the reserved plain mash. <strong>Keep marshmallows off the toddler plate, even when melted.</strong> Let cool and supervise while your child eats seated upright. Serve the baked mash with the adult portions and season the turkey to taste.<br>Chill leftovers in shallow containers within 2 hours, or 1 hour above {90°F|32°C}. Reheat to {165°F|74°C}.',
   items:['season'],tools:['Clean fork and a small plate','Reserved plain mash']}
];
