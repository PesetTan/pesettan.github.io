'use strict';
const groups = [
  ['Lemon-dill salmon', [
    ['salmon','4 × 4 oz','4 × 115 g','skinless salmon fillets, thawed','Choose similar thicknesses, about 1 inch (2.5 cm).'],
    ['butter','2 tbsp','28 g','unsalted butter, melted'],
    ['lemon','1','1','lemon, washed'],
    ['dill','2 tbsp','30 ml','finely chopped fresh dill, divided'],
    ['garlic','1 small','1 small','garlic clove, finely grated']
  ]],
  ['Broccoli orzo', [
    ['orzo','1 cup','180 g','dry orzo pasta'],
    ['broccoli','3 cups','240 g','small broccoli florets','Trim away fibrous stems and chop the florets small.'],
    ['oil','1 tbsp','15 ml','extra-virgin olive oil'],
    ['season','','','Salt and black pepper for the adults, to taste']
  ]]
];
const steps = [
  {name:'Set the rack and check the fish',icon:'therm',time:'8 min',
   text:'Set the rack at <strong>level 3 of 5</strong> from the bottom. Heat the oven to <strong>{400°F|205°C}</strong>. Bring a pot of water to a boil. Run clean fingertips over each fillet, remove any pin bones with tweezers and pat dry. Space the fish on a parchment-lined rimmed pan. Wash hands and utensils.',
   items:['salmon'],tools:['Rimmed pan and parchment','Clean fish tweezers','Medium pot']},
  {name:'Mix the lemon butter',time:'3 min',
   text:'Finely grate {1 tsp|5 ml} of yellow zest, then squeeze {1 tbsp|15 ml} of juice. Mix the zest, melted butter, garlic and half the dill. Brush it over the fish. Keep the lemon juice and remaining dill separate for finishing.',
   items:['butter','lemon','garlic','dill'],tools:['Fine grater and small bowl']},
  {name:'Start the salmon',time:'1 min',
   text:'Bake uncovered on level 3 for about 10–15 minutes. Set a timer for 10 minutes and start the orzo right away.',
   items:[],tools:['Prepared salmon']},
  {name:'Cook the pasta and broccoli together',time:'8–12 min',
   text:'While the salmon bakes, stir the orzo into the boiling water. Use the package timing. Add the broccoli for the <strong>last 5 minutes</strong>. Check the salmon when its timer rings. Cook until the pasta is soft and the florets mash easily with a fork. Save {¼ cup|60 ml} of pasta water, then drain.',
   items:['orzo','broccoli'],tools:['Pot of boiling water','Fine strainer']},
  {name:'Check the salmon',time:'At 10 min',
   text:'When the timer rings, check each fillet, even if the pasta is still cooking. Insert a thermometer sideways into the thickest section. Transfer each piece to a clean plate once it reaches <strong>{145°F|63°C}</strong>. Recheck thicker pieces every few minutes.',
   items:[],tools:['Instant-read thermometer','Clean plate']},
  {name:'Keep the orzo soft',time:'2 min',
   text:'Toss the orzo and broccoli with the olive oil and a splash of cooking water. Set aside a small scoop for your child before adding salt or extra lemon.',
   items:['oil'],tools:['Colander and mixing bowl']},
  {name:'Flake, check and serve',time:'3 min',
   text:'Break a small portion of cooked salmon into tiny soft flakes, checking each one again for bones. Mash the broccoli into the orzo and loosen with water if sticky. Let the food cool. Serve with your child seated upright and supervised. Finish the adults’ plates with lemon juice, remaining dill, salt and pepper.',
   items:['season'],tools:['Reserved lemon juice and dill','Clean fork and small plate']}
];
