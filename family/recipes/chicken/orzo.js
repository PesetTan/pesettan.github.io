'use strict';
const groups = [
  ['Orzo and sauce', [
    ['stock','4 cups','950 ml','low-sodium chicken stock','Use 3 cups (710 ml) to start. Hold the last cup in reserve.'],
    ['orzo','1½ cups','255 g','dry orzo','Use 9 oz by weight if your pasta is a different size.'],
    ['dried','1 (8 oz) jar','1 (225 g) jar','oil-packed sun-dried tomatoes, sliced','Reserve 1 tbsp (15 ml) of the oil.'],
    ['paste','2 tbsp','30 ml','tomato paste'],
    ['garlic','3 cloves','3 cloves','garlic, minced'],
    ['italian','1 tsp','5 ml','Italian seasoning'],
    ['pepper','½ tsp','2.5 ml','ground black pepper'],
    ['chile','¼ tsp','1.25 ml','red pepper flakes, optional'],
    ['salt','','','Salt, only if needed after baking']
  ]],
  ['Chicken, bacon and vegetables', [
    ['bacon','4 slices','110 g','regular-cut bacon','Cook until crisp, then divide in half.'],
    ['broccoli','2 cups','180 g','fresh broccoli florets','Cut into small, bite-size pieces.'],
    ['cream','½ cup','120 ml','heavy cream'],
    ['chicken','2 cups','225 g','shredded cooked rotisserie chicken'],
    ['cherry','2 cups','285 g','cherry tomatoes, halved'],
    ['spinach','2 cups','55 g','baby spinach, roughly chopped']
  ]],
  ['Parmesan crust and finish', [
    ['parmesan','½ cup','57 g','finely grated Parmesan, divided'],
    ['panko','½ cup','120 ml','panko breadcrumbs'],
    ['basil','¼ cup','10 g','fresh basil leaves, torn'],
    ['zest','½ tsp','2.5 ml','finely grated lemon zest, optional']
  ]]
];
const steps = [
  {name:'Set up the baking dish',time:'5 min',
   text:'Set the rack at <strong>level 3 of 5</strong> from the bottom. For the final broil, check for about {10 inches|25 cm} of clearance below the top element while the oven is cold. Heat the oven to <strong>{425°F|220°C}</strong>. Use a deep, <strong>broiler-safe metal</strong> {9 × 13-inch|23 × 33 cm} pan. Drain the tomatoes, saving {1 tbsp|15 ml} oil for the crust. Hold back <strong>{1 cup|240 ml} of stock</strong> for adjustments.',
   items:['dried','stock'],tools:['Deep broiler-safe baking pan','Foil','Measuring cup and a small bowl']},
  {name:'Start the covered bake',time:'25–30 min',
   text:'Whisk the tomato paste into <strong>{3 cups|710 ml} of stock</strong> in the pan. Stir in garlic, Italian seasoning, pepper, optional chile flakes and sun-dried tomatoes. Spread the dry orzo evenly under the liquid. Seal tightly with foil. Center the pan on level 3 and <strong>bake for 25 minutes</strong>. Prepare the bacon and broccoli while it bakes.',
   items:['paste','garlic','italian','pepper','chile','orzo'],tools:['Drained sun-dried tomatoes','{3 cups|710 ml} stock','Whisk']},
  {name:'Crisp the bacon and steam the broccoli',time:'While baking',
   text:'Cook the bacon in a skillet over medium heat, turning until crisp. Drain on paper towels and crumble. <strong>Save half for serving.</strong> Steam the broccoli over boiling water for <strong>2 minutes</strong>, just until bright green and still firm. Drain well and pat dry. Prep the chicken, tomatoes and spinach. Warm the reserved stock.',
   items:['bacon','broccoli'],tools:['Skillet and tongs','Paper towels','Saucepan with lid and steamer basket','Reserved stock']},
  {name:'Fold in the chicken and vegetables',time:'10–12 min',
   text:'At 25 minutes, lift the foil away from you and stir. If the orzo is hard, cover and bake in 5-minute intervals, adding {¼ cup|60 ml} hot stock only if dry. When almost tender, fold in the cream, chicken, broccoli, tomatoes, spinach, <strong>half the bacon</strong> and half the Parmesan. Bake uncovered on the same rack for 10–12 minutes, or until the center reaches <strong>{165°F|74°C}</strong>.',
   items:['cream','chicken','cherry','spinach','parmesan'],tools:['Steamed broccoli and half the crisp bacon','Use {¼ cup|28 g} Parmesan here. Save the rest for the crust.','Instant-read thermometer']},
  {name:'Top with Parmesan crumbs',time:'3 min',
   text:'While the chicken heats, mix the panko with the reserved tomato oil and remaining Parmesan. Take the pan out and switch on the broiler. Stir once. If the orzo is stiff, loosen with a splash of hot stock. It should look a little saucy. Scatter the crumbs evenly on top.',
   items:['panko'],tools:['{1 tbsp|15 ml} reserved oil','Remaining {¼ cup|29 g} Parmesan']},
  {name:'Broil, rest and add the bacon',time:'1–3 min + rest',
   text:'Return the pan to <strong>level 3</strong>. Broil for about 1–3 minutes. Watch continuously, checking every 30 seconds, and remove as soon as the crumbs turn golden. <strong>Rest 10 minutes</strong> to let the sauce thicken. Scatter the <strong>remaining crisp bacon</strong>, basil and optional lemon zest over the crust just before serving. Taste before salting.',
   items:['basil','zest','salt'],tools:['Reserved half of the bacon','Oven mitts and heatproof trivet']}
];
