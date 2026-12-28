'use strict';
const groups = [
  ['Chicken and garlic-Dijon marinade', [
    ['thighs','1 lb','450 g','fresh boneless, skinless chicken thighs','Weigh before cooking. Unfold the thighs and trim excess fat.'],
    ['oil','2 tbsp','30 ml','olive oil'],
    ['mGarlic','3 cloves','3 cloves','garlic, minced for the marinade'],
    ['mItalian','1½ tsp','7.5 ml','Italian seasoning'],
    ['paprika','1 tsp','5 ml','regular paprika','Use the mild variety labeled “Paprika” on the jar.'],
    ['dijon','1 tsp','5 ml','Dijon mustard'],
    ['mPepper','½ tsp','2.5 ml','ground black pepper']
  ]],
  ['Orzo and sauce', [
    ['stock','4 cups','950 ml','low-sodium chicken stock','Use 3 cups (710 ml) to start. Hold the last cup in reserve.'],
    ['orzo','1½ cups','255 g','dry orzo','Use 9 oz by weight if your pasta is a different size.'],
    ['dried','1 (8 oz) jar','1 (225 g) jar','oil-packed sun-dried tomatoes, sliced','Reserve 1 tbsp (15 ml) of the oil.'],
    ['paste','2 tbsp','30 ml','tomato paste'],
    ['garlic','3 cloves','3 cloves','garlic, minced for the sauce'],
    ['italian','1 tsp','5 ml','Italian seasoning'],
    ['pepper','½ tsp','2.5 ml','ground black pepper'],
    ['chile','¼ tsp','1.25 ml','red pepper flakes, optional, for adult plates'],
    ['salt','','','Salt, only if needed after baking']
  ]],
  ['Bacon, cream and vegetables', [
    ['bacon','4 slices','110 g','regular-cut bacon','Cook until crisp, then divide in half.'],
    ['broccoli','2 cups','180 g','fresh broccoli florets','Cut into small, bite-size pieces.'],
    ['cream','½ cup','120 ml','heavy cream'],
    ['cherry','2 cups','285 g','cherry tomatoes, quartered lengthwise'],
    ['spinach','2 cups','55 g','baby spinach, roughly chopped']
  ]],
  ['Parmesan crust and finish', [
    ['parmesan','½ cup','57 g','finely grated Parmesan, divided'],
    ['panko','½ cup','30 g','panko breadcrumbs'],
    ['basil','¼ cup','10 g','fresh basil leaves, torn'],
    ['zest','½ tsp','2.5 ml','finely grated lemon zest, optional']
  ]]
];
const steps = [
  {name:'Marinate the chicken',icon:'moon',time:'2–4 hr',
   text:'In a shallow glass or food-grade plastic container, whisk the olive oil, 3 cloves of minced garlic, {1½ tsp|7.5 ml} Italian seasoning, {1 tsp|5 ml} regular paprika, Dijon and {½ tsp|2.5 ml} pepper. Save the sauce seasonings for step 3. Coat both sides of the unfolded thighs and lay them flat. Cover tightly and <strong>refrigerate for 2–4 hours</strong> on the bottom shelf at {40°F|4°C} or below. Wash hands and utensils. For best texture, marinate no longer than 24 hours. Cook within 1–2 days of purchase or fridge thawing, including marinade time.',
   items:['thighs','oil','mGarlic','mItalian','paprika','dijon','mPepper'],tools:['Shallow glass or food-grade plastic container with a tight lid']},
  {name:'Heat the oven and crisp the bacon',time:'10–15 min',
   text:'Set the rack at <strong>level 3 of 5</strong> from the bottom, about {10 inches|25 cm} below the broiler. Heat the oven to <strong>{425°F|220°C}</strong>. Use a deep, broiler-safe metal {9 × 13-inch|23 × 33 cm} pan. Crisp the bacon in a skillet over medium heat. Drain, crumble and save half for serving. Pour the fat into a heatproof container and wipe out the skillet for the chicken.',
   items:['bacon'],tools:['Broiler-safe metal baking pan','Large skillet','Paper towels']},
  {name:'Start the covered bake',time:'25 min, then check',
   text:'Drain the sun-dried tomatoes, saving {1 tbsp|15 ml} oil. In the pan, whisk the tomato paste into {3 cups|710 ml} stock. Add the other 3 garlic cloves, {1 tsp|5 ml} Italian seasoning, {½ tsp|2.5 ml} pepper and drained tomatoes. Spread dry orzo under the liquid, seal with foil and <strong>bake for 25 minutes</strong>. Do steps 4 and 5 while it bakes.',
   items:['dried','stock','paste','garlic','italian','pepper','orzo'],portions:{stock:'{3 cups|710 ml} low-sodium stock for the orzo'},tools:['Whisk and foil','Small bowl for tomato oil']},
  {name:'Cook the boneless thighs',time:'During the bake',
   text:'Heat the skillet over medium. Lift the thighs out, let excess marinade drip off and discard it. Lay the thighs flat in a single layer. Cook about 5–7 minutes per side, checking thin pieces early. Reduce the heat if the garlic darkens. Cook each thigh to <strong>{165°F|74°C}</strong> in the thickest part. Transfer with clean tongs to a clean board. Rest briefly and chop into small pieces for step 6.',
   items:['thighs'],portions:{thighs:'Marinated boneless thighs from step 1'},tools:['Skillet','Instant-read thermometer','Clean board and tongs']},
  {name:'Steam the broccoli',time:'During the bake',
   text:'Steam the broccoli for 2 minutes and drain well. For a toddler, steam a few pieces longer until easily mashed and set them aside. Quarter the cherry tomatoes lengthwise, chop the spinach and warm the reserved {1 cup|240 ml} stock for adjustments.',
   items:['broccoli','cherry','spinach','stock'],portions:{stock:'{1 cup|240 ml} reserved stock, to use as needed'},tools:['Saucepan and steamer basket']},
  {name:'Fold in the cooked chicken',time:'10–12 min',
   text:'After 25 minutes, stir the orzo. If hard, cover and bake in 5-minute intervals, adding {¼ cup|60 ml} warm stock only if dry. When nearly tender, fold in the chopped thighs, cream, broccoli, tomatoes, spinach, half the bacon and {¼ cup|28 g} Parmesan. Bake uncovered until the center reaches <strong>{165°F|74°C}</strong>, about 10–12 minutes.',
   items:['cream','parmesan'],portions:{parmesan:'{¼ cup|28 g} grated Parmesan for the sauce'},tools:['Chopped chicken thighs from step 4','Steamed broccoli, tomatoes and spinach','Half the crumbled bacon','Instant-read thermometer']},
  {name:'Add the Parmesan crumbs',time:'3 min',
   text:'Mix the panko with the reserved tomato oil and remaining {¼ cup|29 g} Parmesan. Remove the pan and turn on the broiler. Stir in a splash of warm stock if needed. Scatter the crumbs evenly over the pasta.',
   items:['panko'],tools:['{1 tbsp|15 ml} reserved oil','Remaining {¼ cup|29 g} Parmesan']},
  {name:'Broil, rest and serve',time:'1–3 min + 10 min rest',
   text:'Broil on level 3 for 1–3 minutes until golden, watching closely and checking every 30 seconds. <strong>Rest 10 minutes.</strong> For a child, choose soft orzo under the crust, shred the chicken, remove chewy bits, mash in the reserved tender broccoli and let cool. Finish adult plates with the remaining bacon, basil, optional zest and chile flakes. Taste before salting.',
   items:['basil','zest','chile','salt'],tools:['Reserved half of the bacon','Oven mitts and heatproof trivet']}
];
