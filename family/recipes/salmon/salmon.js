'use strict';
const groups = [
  ['Lemon-dill salmon', [
    ['salmon','4 × 4 oz','4 × 115 g','skinless salmon fillets, thawed','Choose fillets about 1 inch (2.5 cm) thick. Remove vacuum packaging before thawing overnight in the refrigerator.'],
    ['butter','2 tbsp','28 g','unsalted butter, melted'],
    ['lemon','1','1','lemon, washed'],
    ['dill','2 tbsp','30 ml','finely chopped fresh dill, divided'],
    ['garlic','1 small','1 small','garlic clove, finely grated']
  ]],
  ['Broccoli orzo', [
    ['orzo','1 cup','170 g','dry orzo pasta','Use 6 oz by weight if the size varies.'],
    ['broccoli','3 cups','240 g','small broccoli florets','Trim away fibrous stems and chop the florets small.'],
    ['oil','1 tbsp','15 ml','extra-virgin olive oil'],
    ['season','','','Salt and black pepper for the adults, to taste']
  ]]
];
const steps = [
  {name:'Set the rack and check the fish',icon:'therm',time:'8 min',
   text:'Set the rack at <strong>level 3 of 5</strong> from the bottom. Heat the oven to <strong>{400°F|205°C}</strong>. Bring a pot of water to a boil. Run clean fingertips over each fillet, remove any pin bones with tweezers and pat dry. Tuck thin tail ends under and space the fillets on a parchment-lined rimmed pan. Wash hands and utensils.',
   items:['salmon'],tools:['Rimmed pan and parchment','Clean fish tweezers','Medium pot']},
  {name:'Mix the lemon butter',time:'3 min',
   text:'Finely grate {1 tsp|5 ml} of yellow zest, then squeeze {1 tbsp|15 ml} of juice. Mix the zest, melted butter, garlic and half the dill. Brush it over the fish. Keep the lemon juice and remaining dill separate for finishing.',
   items:['butter','lemon','garlic','dill'],portions:{dill:'{1 tbsp|15 ml} chopped dill for the butter, half the total'},tools:['Fine grater and small bowl']},
  {name:'Bake the salmon',time:'10–15 min',
   text:'Once the oven is hot and the water is boiling, bake the salmon uncovered on level 3. Set a <strong>10-minute timer</strong> for the fish and start the pasta right away. Steps 4 and 5 overlap.',
   items:[],tools:['Prepared salmon']},
  {name:'Cook the pasta and broccoli together',time:'While baking',
   text:'While the salmon bakes, stir the orzo into the boiling water. Set a separate pasta timer using the package directions, typically 8–12 minutes. Add the broccoli for the <strong>last 5 minutes</strong>. Check the fish at 10 minutes even if the pasta is still cooking. When the pasta is tender and the florets mash easily, turn off the heat. Save {¼ cup|60 ml} of pasta water, then drain.',
   items:['orzo','broccoli'],tools:['Pot of boiling water','Fine strainer']},
  {name:'Check the salmon',time:'At 10 min',
   text:'At 10 minutes of baking, check each fillet. Insert a thermometer sideways into the thickest section. Transfer each piece to a clean plate once it reaches <strong>{145°F|63°C}</strong>. Recheck thicker pieces every few minutes.',
   items:[],tools:['Instant-read thermometer','Clean plate']},
  {name:'Keep the orzo soft',time:'2 min',
   text:'Toss the drained orzo and broccoli with the olive oil and a splash of reserved pasta water. Set aside a small scoop for your child before adding salt or extra lemon.',
   items:['oil'],tools:['Colander and mixing bowl']},
  {name:'Flake, check and serve',time:'3 min',
   text:'Break a small portion of cooked salmon into tiny soft flakes, checking each one again for bones. Mash the broccoli into the orzo and loosen with water if sticky. Let the food cool. Serve with your child seated upright and supervised. Finish the adults’ plates with lemon juice, remaining dill, salt and pepper.',
   items:['season'],tools:['Reserved {1 tbsp|15 ml} lemon juice and {1 tbsp|15 ml} dill','Clean fork and small plate']}
];
