'use strict';
const groups = [
  ['Roasted eggplant', [
    ['eggplant','12 oz','340 g','Italian eggplant','Choose one with firm, smooth skin.'],
    ['roastOil','1½ tbsp','22 ml','extra-virgin olive oil for roasting'],
    ['roastSalt','¼ tsp','1.5 g','fine sea salt for the eggplant']
  ]],
  ['Pork ragù', [
    ['sauceOil','2 tsp','10 ml','extra-virgin olive oil for the sauce'],
    ['pork','8 oz','227 g','plain ground pork','Choose unseasoned pork so you can control the salt.'],
    ['sauceSalt','½ tsp','3 g','fine sea salt, divided','Use half on the pork. Add the rest to the sauce only as needed.'],
    ['onion','½ cup','75 g','finely diced yellow onion'],
    ['garlic','3 cloves','3 cloves','garlic, minced'],
    ['paste','1 tbsp','16 g','no-salt-added tomato paste'],
    ['oregano','½ tsp','2.5 ml','dried oregano'],
    ['tomatoes','1 can (14–15 oz)','1 can (400–425 g)','no-salt-added crushed tomatoes'],
    ['water','½ cup','120 ml','water for the sauce'],
    ['basil','3 tbsp','7 g','loosely packed fresh basil leaves','Tear into small pieces. Save a few leaves for serving.']
  ]],
  ['Pasta and cheese', [
    ['rigatoni','8 oz','227 g','dry rigatoni'],
    ['pastaSalt','1½ tsp','9 g','fine sea salt for the pasta water'],
    ['panOil','1 tsp','5 ml','olive oil for the baking dish'],
    ['provolone','4 oz','113 g','mild provolone, coarsely grated','Young caciocavallo works in the same amount.'],
    ['parmesan','¼ cup','21 g','finely grated Parmesan']
  ]]
];
const steps = [
  {name:'Set up the pan and oven',time:'15 min',
   text:'Set the rack at <strong>level 3 of 5</strong>, counting from the bottom. Preheat to <strong>{425°F|220°C}</strong>. Lightly oil the bottom and sides of the <strong>{8 × 11-inch pan, 2½ inches deep|20 × 28 cm pan, 6.4 cm deep}</strong>. Plan to leave the top {½ inch|1.3 cm} empty.<br>Trim the eggplant and slice into {⅜-inch|1 cm} rounds. Halve any wide rounds. Dice the onion, mince the garlic and grate the cheeses.',
   items:['eggplant','panOil','onion','garlic','provolone','parmesan'],tools:['{8 × 11 × 2½-inch|20 × 28 × 6.4 cm} baking dish','Knife and board','Grater']},
  {name:'Roast until silky',time:'20–25 min',
   text:'Spread the eggplant in one layer on a large rimmed metal sheet. Brush both sides with the roasting oil and sprinkle with the eggplant salt. Roast on level 3, flipping after 12 minutes. Take it out when the edges are golden and a fork slides through the centers easily. <strong>Lower the oven to {350°F|175°C}.</strong><br>While the eggplant roasts, start the pork in step 3. Set a timer for the flip.',
   items:['eggplant','roastOil','roastSalt'],portions:{eggplant:'Sliced eggplant from step 1'},tools:['{13 × 18-inch|33 × 46 cm} rimmed sheet pan','Pastry brush, spatula and timer']},
  {name:'Brown the pork',time:'10–12 min',
   text:'Heat the sauce oil in a wide, heavy pot over medium-high heat. Press the pork into a thin layer and sprinkle with half the sauce salt. Leave it undisturbed for 2 minutes to brown, then break it into small crumbles. Stir until cooked through, about 4–5 minutes more. Check the thickest clumps with a clean thermometer for at least <strong>{160°F|71°C}</strong>.<br>Lower the heat to medium. Add the onion and cook for 4–5 minutes until soft, scraping up the browned bits.',
   items:['sauceOil','pork','sauceSalt','onion'],portions:{sauceSalt:'{¼ tsp|1.5 g} salt for the pork',onion:'Diced onion from step 1'},tools:['Wide {5-quart|4.7 L} pot','Wooden spoon','Instant-read thermometer']},
  {name:'Build the tomato sauce',time:'15–18 min',
   text:'Stir in the tomato paste and cook for 1–2 minutes until it darkens to brick red. Add the garlic and oregano and stir for 30 seconds. Pour in the tomatoes. Stir in {½ cup|120 ml} water.<br>Simmer uncovered for 12–15 minutes, stirring occasionally. The sauce should coat a spoon and still flow. <strong>Start the pasta water now</strong> so you can cook the rigatoni while the sauce simmers.',
   items:['paste','garlic','oregano','tomatoes','water'],portions:{garlic:'Minced garlic from step 1'},tools:['Pot of browned pork and onion','Large pot for pasta']},
  {name:'Drain the rigatoni early',time:'During the simmer',
   text:'Bring {2 quarts|1.9 L} water to a boil. Add the pasta salt and rigatoni. Stir well and cook for <strong>3 minutes less than the package’s al dente time</strong>. For a 12-minute pasta, drain at 9 minutes. The center should still feel firm. Save {½ cup|120 ml} cooking water before draining. Leave the pasta unrinsed.',
   items:['pastaSalt','rigatoni'],tools:['Large pot','Measuring cup and colander']},
  {name:'Sauce the pasta',time:'3 min',
   text:'Take the ragù off the heat. Stir in the torn basil, saving a few leaves for serving. Taste a spoonful with a pinch of the grated cheese. Use the other half of the sauce salt only if needed.<br>Set aside <strong>{½ cup|120 ml} ragù</strong>. Fold the drained rigatoni through the rest. If the sauce is thick, loosen it with the saved pasta water, {1 tbsp|15 ml} at a time. The pasta should look glossy with no puddle underneath.',
   items:['basil','sauceSalt'],portions:{sauceSalt:'Up to {¼ tsp|1.5 g} remaining sauce salt'},tools:['Cooked ragù and drained rigatoni','Reserved pasta water','Measuring cup and tasting spoon','Pinch of grated cheese from step 1']},
  {name:'Build two layers',time:'5–8 min',
   text:'Check that the oven is at <strong>{350°F|175°C}</strong>. Spread half the sauced pasta in the oiled dish. Add half the roasted eggplant and half the provolone. Check the fill level now. If the first layer is over {1 inch|2.5 cm} deep, reserve some of the second layer for a smaller dish. Add the remaining pasta. Spoon the reserved ragù over the exposed rigatoni, then add the remaining eggplant and provolone. Scatter the Parmesan on top.<br>Fill the dish no more than <strong>{2 inches|5 cm} deep</strong> to leave {½ inch|1.3 cm} clear for bubbling. Bake any excess in a small oven-safe dish alongside and check it sooner.',
   items:['provolone','parmesan'],portions:{provolone:'Grated provolone, half per layer',parmesan:'Grated Parmesan for the top'},tools:['Prepared baking dish','Sauced pasta, reserved ragù and roasted eggplant','Large spoon']},
  {name:'Bake covered, then brown',time:'30–40 min',icon:'therm',
   text:'Lay parchment over the dish to keep cheese off the foil, then seal with foil. Trim any overhang. Bake on <strong>level 3 at {350°F|175°C}</strong> for 20–25 minutes until bubbling at the edges. Carefully lift off both covers, directing steam away from you.<br>Bake uncovered for 10–15 minutes until golden in spots. Insert a clean thermometer halfway down into the center and check a second spot, keeping the tip clear of the pan. Both should reach <strong>{165°F|74°C}</strong>. If the top browns first, cover loosely and keep baking in 5-minute intervals until hot throughout. Check any second dish separately.',
   items:[],tools:['Baking parchment and foil','Oven mitts','Clean instant-read thermometer']},
  {name:'Rest and serve',time:'10 min',
   text:'Rest the dish for <strong>10 minutes</strong> so the sauce settles. Before garnishing, scoop a soft portion from the middle for your toddler. Remove tough skin and chewy cheese, cut the tubes lengthwise and then into small bites, mash the eggplant and break up any pork clumps. Let cool and supervise while seated upright.<br>Finish the other plates with the saved basil. Refrigerate leftovers in shallow containers at {40°F|4°C} or colder within 2 hours, or 1 hour above {90°F|32°C}. Eat within 3–4 days of cooking the pork and reheat to {165°F|74°C} throughout.',
   items:['basil'],portions:{basil:'Reserved basil leaves'},tools:['Heatproof trivet','Serving spoon','Fork and knife for the toddler portion']}
];
