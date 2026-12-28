'use strict';
const groups = [
  ['Chicken and garlic-Dijon marinade', [
    ['thighs','1 lb','450 g','boneless, skinless chicken thighs','For a shortcut, skip this group and use 2 cups (225 g) of shredded cooked rotisserie chicken.'],
    ['oil','2 tbsp','30 ml','olive oil'],
    ['mGarlic','3 cloves','3 cloves','garlic, minced'],
    ['mItalian','1½ tsp','7.5 ml','Italian seasoning'],
    ['paprika','1 tsp','5 ml','sweet paprika'],
    ['dijon','1 tsp','5 ml','Dijon mustard'],
    ['mPepper','½ tsp','2.5 ml','ground black pepper']
  ]],
  ['Orzo and sauce', [
    ['stock','4 cups','950 ml','low-sodium chicken stock','Use 3 cups (710 ml) to start. Hold the last cup in reserve.'],
    ['orzo','1½ cups','255 g','dry orzo','Use 9 oz by weight if your pasta is a different size.'],
    ['dried','1 (8 oz) jar','1 (225 g) jar','oil-packed sun-dried tomatoes, sliced','Reserve 1 tbsp (15 ml) of the oil.'],
    ['paste','2 tbsp','30 ml','tomato paste'],
    ['garlic','3 cloves','3 cloves','garlic, minced'],
    ['italian','1 tsp','5 ml','Italian seasoning'],
    ['pepper','½ tsp','2.5 ml','ground black pepper'],
    ['chile','¼ tsp','1.25 ml','red pepper flakes, optional, for adult plates'],
    ['salt','','','Salt, only if needed after baking']
  ]],
  ['Bacon, broccoli and greens', [
    ['bacon','4 slices','110 g','regular-cut bacon','Cook until crisp, then divide in half.'],
    ['broccoli','2 cups','180 g','fresh broccoli florets','Cut into small, bite-size pieces.'],
    ['cream','½ cup','120 ml','heavy cream'],
    ['cherry','2 cups','285 g','cherry tomatoes, quartered lengthwise'],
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
  {name:'Marinate the chicken',icon:'moon',time:'2–4 hr',
   text:'For the rotisserie shortcut, skip this step and step 4. Use {2 cups|225 g} shredded cooked chicken in step 6. Unfold the boneless, skinless thighs and trim excess fat. Whisk the oil, minced garlic, Italian seasoning, paprika, Dijon and pepper. Coat the thighs, cover and <strong>refrigerate for 2–4 hours</strong>. Wash hands and utensils.',
   items:['thighs','oil','mGarlic','mItalian','paprika','dijon','mPepper'],tools:['Covered bowl or resealable food bag']},
  {name:'Heat the oven and crisp the bacon',time:'10–15 min',
   text:'Set the rack at <strong>level 3 of 5</strong> from the bottom, about {10 inches|25 cm} below the broiler. Heat the oven to <strong>{425°F|220°C}</strong>. Use a deep, broiler-safe metal {9 × 13-inch|23 × 33 cm} pan. Crisp the bacon in a skillet over medium heat. Drain, crumble and save half for serving. Drain the fat and wipe the skillet clean.',
   items:['bacon'],tools:['Broiler-safe metal baking pan','Large skillet','Paper towels']},
  {name:'Start the covered bake',time:'25–30 min',
   text:'Drain the sun-dried tomatoes, saving {1 tbsp|15 ml} oil. In the baking pan whisk the paste into {3 cups|710 ml} stock. Stir in the sauce garlic, Italian seasoning, pepper and drained tomatoes. Spread dry orzo under the liquid, seal with foil and <strong>bake for 25 minutes</strong>. Do steps 4 and 5 while it bakes.',
   items:['dried','stock','paste','garlic','italian','pepper','orzo'],tools:['Whisk and foil','Small bowl for tomato oil']},
  {name:'Cook the boneless thighs',time:'10–15 min',
   text:'Heat the skillet over medium. Lift the thighs out, let excess marinade drip off and discard it. Lay the thighs flat in a single layer. Cook about 5–7 minutes per side, checking thin pieces early. Reduce the heat if the garlic darkens. Cook each thigh to <strong>{165°F|74°C}</strong> in the thickest part. Use clean tongs and a clean board. Rest briefly and chop into small pieces.',
   items:['thighs'],tools:['Skillet','Instant-read thermometer','Clean board and tongs']},
  {name:'Steam the broccoli',time:'5 min',
   text:'Steam the florets for 2 minutes, then drain and pat dry. For a toddler, steam a few pieces longer until easily mashed. Quarter the tomatoes lengthwise, chop the spinach and warm the remaining {1 cup|240 ml} stock.',
   items:['broccoli','cherry','spinach','stock'],tools:['Saucepan and steamer basket']},
  {name:'Fold in the cooked chicken',time:'10–12 min',
   text:'At 25 minutes, stir the orzo. If hard, cover and bake in 5-minute intervals, adding {¼ cup|60 ml} hot stock only if dry. Once nearly tender, fold in the cream, cooked chicken, vegetables, half the bacon and half the Parmesan. Bake uncovered for 10–12 minutes or until the center reaches <strong>{165°F|74°C}</strong>.',
   items:['cream','parmesan'],tools:['Cooked, chopped thighs or {2 cups|225 g} shredded rotisserie chicken','Steamed broccoli, tomatoes and spinach','Half the crumbled bacon','Instant-read thermometer']},
  {name:'Add the Parmesan crumbs',time:'3 min',
   text:'Mix panko with the reserved tomato oil and remaining cheese. Remove the pan and turn on the broiler. Stir in a splash of warm stock if needed. Scatter the crumbs evenly over the pasta.',
   items:['panko'],tools:['{1 tbsp|15 ml} reserved oil','Remaining {¼ cup|29 g} Parmesan']},
  {name:'Broil, rest and serve',time:'1–3 min + rest',
   text:'Broil on level 3 until golden, watching closely and checking every 30 seconds. <strong>Rest 10 minutes.</strong> For a child, scoop soft orzo from under the crust, shred chicken finely, mash the vegetables and cool. Finish adult plates with the remaining bacon, basil, optional zest and chile flakes. Taste before salting.',
   items:['basil','zest','chile','salt'],tools:['Reserved half of the bacon','Oven mitts and heatproof trivet']}
];
