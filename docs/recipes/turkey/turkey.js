'use strict';
const groups = [
  ['Turkey & beef meatloaves', [
    ['panko','½ cup','30 g','plain panko breadcrumbs'],
    ['milk','3 tbsp','45 ml','whole milk'],
    ['zucchini','¼ cup','38 g','finely grated zucchini, firmly squeezed','Measure after squeezing in a clean towel.'],
    ['egg','1','1','large egg, beaten'],
    ['onion','2 tbsp','30 ml','finely grated onion','Drain off any pooled juice.'],
    ['garlic','1 clove','1 clove','garlic, finely grated'],
    ['paste','1 tbsp','15 ml','no-salt-added tomato paste'],
    ['paprika','1 tsp','5 ml','mild smoked paprika for the meat'],
    ['worcester','2 tsp','10 ml','Worcestershire sauce for the meat','Check the label for anchovies.'],
    ['turkey','¾ lb','340 g','ground turkey, 93% lean'],
    ['beef','½ lb','227 g','ground beef, 85% lean'],
    ['oil','1 tbsp','15 ml','neutral cooking oil, divided','Use a third for the sheet pan and a third for each batch.']
  ]],
  ['Red glaze', [
    ['ketchup','¼ cup','60 ml','tomato ketchup'],
    ['glazeSugar','1 tbsp','13 g','packed light brown sugar for the glaze'],
    ['glazeWorcester','1 tsp','5 ml','Worcestershire sauce for the glaze'],
    ['dijon','1 tsp','5 ml','smooth Dijon mustard'],
    ['glazePaprika','½ tsp','2.5 ml','mild smoked paprika for the glaze']
  ]],
  ['Baked sweet potato mash', [
    ['potato','1½ lb','680 g','orange sweet potatoes','Weigh before peeling. Cut into 1-inch (2.5 cm) cubes.'],
    ['butter','1 tbsp','14 g','unsalted butter'],
    ['sugar','1 tbsp','13 g','packed light brown sugar for the mash'],
    ['marshmallows','½ cup','25 g','mini marshmallows','For the adult portions only.'],
    ['season','','','Salt and black pepper for the adults, to taste']
  ]]
];
const steps = [
  {name:'Heat the oven and prep the potatoes',icon:'therm',time:'10 min',
   text:'Set the rack at <strong>level 3 of 5</strong> from the bottom. Heat to <strong>{400°F|205°C}</strong>. Line a rimmed metal sheet pan with foil and rub it with {1 tsp|5 ml} oil. Peel the sweet potatoes, cut into {1-inch|2.5 cm} cubes and cover with cold water in a saucepan. Leave the heat off for now.',
   items:['potato','oil'],portions:{oil:'{1 tsp|5 ml} oil for the pan'},tools:['{13 × 18-inch|33 × 46 cm} rimmed sheet pan and foil','Medium saucepan']},
  {name:'Mix the red glaze and soak the crumbs',time:'5 min',
   text:'Soak the panko in the milk for 5 minutes. In a separate bowl, stir together {¼ cup|60 ml} ketchup, {1 tbsp|13 g} brown sugar, {1 tsp|5 ml} each of Worcestershire and Dijon, and {½ tsp|2.5 ml} smoked paprika. Divide the glaze equally between two small bowls before handling raw meat. Keep the second bowl and a clean spoon aside for the final coat.',
   items:['panko','milk','ketchup','glazeSugar','glazeWorcester','dijon','glazePaprika'],tools:['Large mixing bowl','Two small bowls and two spoons']},
  {name:'Shape eight mini loaves',time:'8–10 min',
   text:'Squeeze the grated zucchini firmly in a clean towel. Measure {¼ cup|38 g} after squeezing. Stir it into the soaked crumbs with the egg, onion, garlic, tomato paste, {1 tsp|5 ml} smoked paprika and {2 tsp|10 ml} Worcestershire. Fold in the turkey and beef just until evenly mixed.<br>Shape 8 equal ovals about {1 inch|2.5 cm} thick with broad, flat tops and bottoms. Avoid packing them tightly. Wash hands, tools and surfaces after contact with raw meat.',
   items:['zucchini','egg','onion','garlic','paste','paprika','worcester','turkey','beef'],tools:['Soaked panko','Grater and clean towel','Plate for uncooked loaves']},
  {name:'Sear one face until browned',time:'6–8 min',
   text:'Start the potatoes over high heat. Once boiling, reduce to a simmer and set a separate timer for 12–15 minutes. Keep an eye on the pot as you sear the meat.<br>Meanwhile, heat {1 tsp|5 ml} oil in a {12-inch|30 cm} skillet over medium-high heat until shimmering. Add four loaves with space between them. Leave undisturbed for 2–3 minutes until a deep brown crust forms and releases easily. Lift them onto the prepared tray <strong>browned side up</strong>. Repeat with the remaining {1 tsp|5 ml} oil and four loaves. Space them {2 inches|5 cm} apart and proceed straight to the oven.',
   items:['oil'],portions:{oil:'{2 tsp|10 ml} remaining oil, split between batches'},tools:['Heavy skillet','Wide thin spatula','Prepared sheet pan','Two timers']},
  {name:'Bake with two thin coats of glaze',time:'12–20 min total',
   text:'Spread the first bowl of glaze thinly over the browned tops, leaving the edges exposed. Bake on rack 3 at <strong>{400°F|205°C}</strong> for 8 minutes. While they bake, work on the mash in step 6.<br>At 8 minutes, use the reserved clean spoon and second bowl to apply another thin coat. Return the tray to the oven. Set a timer for 4 more minutes, then check each loaf as in step 7. Discard glaze that touched undercooked meat.',
   items:[],tools:['Two bowls of red glaze','Separate spoon for each coat','Timer']},
  {name:'Mash the sweet potatoes',time:'While baking',
   text:'When the potatoes are very soft, reserve a little cooking water and drain. Mash with {1 tbsp|14 g} butter. Add only enough cooking water for a thick, smooth mash. <strong>Set aside plain mash for your toddler in a separate bowl.</strong> Stir {1 tbsp|13 g} packed light brown sugar into the remaining hot mash until dissolved. Cover to keep warm. Pause for the glaze and temperature checks whenever the oven timer rings.',
   items:['butter','sugar'],tools:['Cooked sweet potatoes','Colander','Potato masher','Small bowl for plain mash']},
  {name:'Check the centers and rest',time:'From 12 min in the oven',
   text:'At 12 minutes of oven time, insert a clean instant-read thermometer sideways into the center of each loaf. Move each one to a clean plate as it reaches <strong>{165°F|74°C}</strong>. Recheck the rest every 2 minutes with a clean thermometer. The turkey in the blend requires this temperature even if the glaze looks done. If a top darkens early, shield it loosely with foil.<br>Once all are out, reduce the oven to {375°F|190°C}. Rest the loaves uncovered for at least 5 minutes while you toast the topping. Stop cooking at temperature even if the centers look light.',
   items:[],tools:['Instant-read thermometer','Clean plate','Foil if needed']},
  {name:'Toast the marshmallows',time:'7–10 min',
   text:'Spoon the hot, sweetened mash into a {1-quart|1-liter} oven-safe dish. In an {8 × 11-inch|20 × 28 cm} dish, mound the mash at one end so it stays thick. Scatter {½ cup|25 g} mini marshmallows over the top.<br>Bake uncovered at <strong>{375°F|190°C} on rack 3 of 5</strong> for about <strong>7–10 minutes</strong>. Check at 5 minutes, sooner if the oven is still cooling down. Remove as soon as the tops are puffed and light golden. Let cool briefly.',
   items:['marshmallows'],tools:['Hot brown sugar mash','Oven-safe baking dish','Oven mitts']},
  {name:'Serve the meatloaves and mash',time:'3 min',
   text:'For a toddler, remove the glaze and firm edges, finely crumble the fully cooked center and moisten with reserved plain mash. <strong>Keep marshmallows off the toddler plate, even when melted.</strong> Let cool and supervise while your child eats seated upright. Serve the baked mash with the adult portions and season to taste.<br>Refrigerate leftovers in shallow containers within 2 hours, or 1 hour above {90°F|32°C}. Reheat to {165°F|74°C}.',
   items:['season'],tools:['Clean fork and a small plate','Reserved plain mash']}
];
