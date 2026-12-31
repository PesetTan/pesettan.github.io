'use strict';
const groups = [
  ['Miso chicken', [
    ['chicken','1¼ lb','570 g','boneless, skinless chicken thighs','Four similar-sized thighs, trimmed and opened flat.'],
    ['miso','2 tbsp','34 g','white miso for the marinade','Keep the miso for the broth separate.'],
    ['ginger','1 tbsp','6 g','finely grated fresh ginger for the chicken'],
    ['garlic','2 cloves','2 cloves','garlic, finely grated'],
    ['soy','1 tbsp','15 ml','reduced-sodium soy sauce'],
    ['honey','2 tsp','14 g','honey'],
    ['vinegar','2 tsp','10 ml','unseasoned rice vinegar'],
    ['searOil','2 tsp','10 ml','neutral oil for searing']
  ]],
  ['Jasmine rice and vegetables', [
    ['rice','1 cup','190 g','uncooked white jasmine rice'],
    ['water','1½ cups','355 ml','water for the rice','Follow your rice package if it calls for a different ratio.'],
    ['mushrooms','8 oz','227 g','cremini mushrooms, thinly sliced'],
    ['bok','4 small heads','450 g','baby bok choy'],
    ['vegOil','2 tsp','10 ml','neutral oil for the vegetables']
  ]],
  ['Ginger broth', [
    ['stock','4 cups','950 ml','unsalted chicken stock'],
    ['brothGinger','2 tsp','4 g','finely grated fresh ginger for the broth'],
    ['brothMiso','2 tbsp','34 g','white miso for the broth','Use fresh paste straight from the tub.'],
    ['finishSoy','Up to 2 tsp','Up to 10 ml','reduced-sodium soy sauce, to taste']
  ]],
  ['To finish', [
    ['scallions','2','2','scallions, thinly sliced','Separate the white and green parts.'],
    ['sesame','2 tsp','6 g','toasted sesame seeds, optional'],
    ['chili','1 tsp','5 ml','chili garlic oil, optional','For individual adult bowls.']
  ]]
];
const steps = [
  {name:'Coat the chicken',time:'10 min + 30 min chill',
   text:'Whisk the marinade miso, ginger, garlic, soy sauce, honey and rice vinegar in a shallow glass or food-safe plastic container. Coat both sides of the thighs, lay them flat and cover tightly. Refrigerate on the bottom shelf at {40°F|4°C} or colder for <strong>30 minutes</strong>. Wash your hands and clean the work surface.<br>Start steps 2 and 3 while the chicken marinates.',
   items:['chicken','miso','ginger','garlic','soy','honey','vinegar'],tools:['Shallow container with a lid','Fine grater and whisk']},
  {name:'Steam the jasmine rice',time:'25–30 min',
   text:'Rinse and drain the rice. Combine with {1½ cups|355 ml} water or the package amount. Bring to a boil, cover tightly and turn the heat to low. Simmer about 15 minutes until the water is absorbed. Remove from heat and rest covered for 10 minutes. Fluff gently and keep covered until serving.<br>While it cooks, slice the mushrooms and scallions. Halve the bok choy lengthwise, rinse between the leaves and pat dry.',
   items:['rice','water','mushrooms','scallions','bok'],tools:['Small saucepan with a tight lid','Sieve','Board and knife']},
  {name:'Infuse the stock',time:'10 min',
   text:'Combine the stock, the ginger for the broth and the scallion whites. Bring to a gentle simmer and cook, partly covered, for 8–10 minutes. Keep hot over low heat. <strong>Save the broth miso for step 6.</strong>',
   items:['stock','brothGinger','scallions'],portions:{scallions:'Scallion whites from step 2'},tools:['Medium saucepan with lid']},
  {name:'Sear without scorching',time:'12–16 min',icon:'therm',
   text:'After the 30-minute chill, lift the thighs out and gently wipe off thick clumps of marinade, leaving a thin coating. Discard the used marinade. Heat the searing oil in a {12-inch|30 cm} skillet over medium heat.<br>Lay the thighs smooth side down in a single layer. Cook undisturbed for 5–7 minutes. Flip and cook another 5–7 minutes, lowering the heat if the glaze darkens quickly. Check each thigh from the side in the thickest part for <strong>{165°F|74°C}</strong>. If needed, cover and cook on low, checking every 2 minutes. Transfer with clean tongs to a clean plate and rest while you cook the vegetables.',
   items:['chicken','searOil'],portions:{chicken:'Marinated thighs from step 1'},tools:['Large skillet with lid','Paper towels','Tongs, instant-read thermometer and clean plate']},
  {name:'Brown the mushrooms and greens',time:'8–10 min',
   text:'Take the skillet off the heat and carefully wipe away any burnt glaze with a paper towel held in tongs. Return to medium-high heat. Add the vegetable oil and spread out the mushrooms. Cook for 4–5 minutes until browned, stirring occasionally. Move them to a clean bowl.<br>Set the bok choy cut side down and sear for 2 minutes. Add {2 tbsp|30 ml} of the hot stock, cover and steam for 2–3 minutes until the stems are tender. Give thicker stems a little longer.',
   items:['vegOil','mushrooms','bok'],portions:{mushrooms:'Sliced mushrooms from step 2',bok:'Halved bok choy from step 2'},tools:['Skillet and lid','Tongs and bowl','Hot stock from step 3']},
  {name:'Finish the broth',time:'3 min',
   text:'Remove the stock from the heat. <strong>Reserve a few spoonfuls of plain ginger broth for your toddler.</strong> Whisk the fresh broth miso with {½ cup|120 ml} of hot stock in a small bowl until smooth. Stir it back into the pot. Avoid boiling after adding miso.<br>Taste with a bite of rice and chicken. If needed, add the finishing soy sauce {½ tsp|2.5 ml} at a time, up to {2 tsp|10 ml} total.',
   items:['brothMiso','finishSoy'],tools:['Ginger stock','Small bowl, ladle and whisk']},
  {name:'Build the bowls',time:'5 min',
   text:'Slice the rested chicken across the grain. For a toddler, finely shred soft inner meat, remove chewy edges and chop the tender greens very small. Mince the mushrooms or leave them out. Mix with soft rice and the reserved plain broth. Cool before serving, skip the garnishes and supervise while your child sits upright.<br>Divide the remaining jasmine rice, mushrooms and greens among the bowls. Ladle broth around the rice and lay the chicken on top. Finish with scallion greens, sesame and chili oil to taste.',
   items:['scallions','sesame','chili'],portions:{scallions:'Reserved scallion greens'},tools:['Cooked chicken, rice, vegetables and broth','Clean cutting board, knife and bowls']},
  {name:'Save extra portions',time:'If needed',
   text:'Keep rice separate from the soup. Cool extra rice quickly in a shallow layer and refrigerate within 1 hour. Use within 24 hours. Refrigerate the chicken, broth and vegetables in shallow containers within 2 hours, or 1 hour above {90°F|32°C}. Keep at {40°F|4°C} or colder and use within 3–4 days. Reheat only the portion you need to <strong>{165°F|74°C} throughout</strong>. Reheat rice only once.',
   items:[],tools:['Shallow containers with lids','Instant-read thermometer']}
];
