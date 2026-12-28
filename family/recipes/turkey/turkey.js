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
  ['Sweet potato mash', [
    ['potato','1½ lb','680 g','orange sweet potatoes','Weigh before peeling. Cut into 1-inch (2.5 cm) cubes.'],
    ['butter','1 tbsp','14 g','unsalted butter'],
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
   text:'Divide the glaze among all 8 loaves, spreading it thinly. Discard any leftover glaze that touched raw turkey. Bake on the middle rack for <strong>20–28 minutes</strong>. Set a timer for 20 minutes. Start the mash as soon as the loaves go in.',
   items:[],tools:['Prepared tomato glaze']},
  {name:'Make the mash',time:'While baking',
   text:'Bring the potatoes to a boil. Simmer for 12–15 minutes, until very soft. Save a little cooking water, then drain. Mash with the butter and enough cooking water to make a smooth purée. Check the turkey when the timer rings, even if the mash is still cooking.',
   items:['butter'],tools:['Prepared sweet potatoes','Colander and potato masher']},
  {name:'Check each loaf',time:'5 min rest',
   text:'After 20 minutes of baking, insert a thermometer sideways into the center of each loaf. Transfer those at <strong>{165°F|74°C}</strong> to a clean plate. Keep baking the rest and recheck every 2–3 minutes with a clean thermometer. Rest each cooked loaf for 5 minutes.',
   items:[],tools:['Instant-read thermometer','Clean plate']},
  {name:'Serve a soft toddler portion',time:'3 min',
   text:'Finely crumble some fully cooked turkey, removing any firm edges. Stir a little mash into the crumbs to moisten them. Cool to a comfortable temperature and offer a small portion with extra mash. Have your child sit upright and stay with them as they eat. Season the adult plates separately.',
   items:['season'],tools:['Clean fork and a small plate']}
];
