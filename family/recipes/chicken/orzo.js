'use strict';
const groups = [
  ['Chicken and garlic-Dijon marinade', [
    ['thighs','1 lb','450 g','fresh boneless, skinless chicken thighs','Weigh before cooking. Unfold the thighs and trim excess fat.'],
    ['oil','2 tbsp','30 ml','olive oil'],
    ['mGarlic','3 cloves','3 cloves','garlic, minced for the marinade'],
    ['mItalian','1½ tsp','7.5 ml','Italian seasoning'],
    ['paprika','1 tsp','5 ml','regular paprika','Use the mild variety labeled “Paprika” on the jar.'],
    ['dijon','1 tsp','5 ml','Dijon mustard'],
    ['mSalt','¼ tsp','1.5 g','fine sea salt for the marinade'],
    ['mPepper','½ tsp','2.5 ml','ground black pepper']
  ]],
  ['Orzo and sauce', [
    ['stock','4 cups','950 ml','low-sodium chicken stock','Start with 3 cups (710 ml). Use the rest only if the orzo is still firm and dry.'],
    ['orzo','1½ cups','255 g','dry orzo','Use 9 oz by weight if your pasta is a different size.'],
    ['dried','¼ cup','28 g','oil-packed sun-dried tomatoes, drained','Measure loosely, then chop finely.'],
    ['paste','1 tbsp','15 ml','tomato paste'],
    ['garlic','3 cloves','3 cloves','garlic, minced for the sauce'],
    ['italian','1 tsp','5 ml','Italian seasoning'],
    ['orzoSalt','¼ tsp','1.5 g','fine sea salt for the orzo'],
    ['pepper','½ tsp','2.5 ml','ground black pepper'],
    ['chile','¼ tsp','1.25 ml','red pepper flakes, optional, for adult plates']
  ]],
  ['Bacon, cream and vegetables', [
    ['bacon','4 slices','110 g','regular-cut bacon','Cook until crisp, then divide in half.'],
    ['broccoli','2 cups','180 g','fresh broccoli florets','Cut into small, bite-size pieces.'],
    ['cream','¼–½ cup','60–120 ml','plain whipping cream or heavy cream','Use unsweetened liquid cream. Start with ¼ cup (60 ml).'],
    ['cherry','1 cup','150 g','cherry tomatoes','Measure whole, then quarter lengthwise.'],
    ['spinach','2 cups','55 g','baby spinach, roughly chopped']
  ]],
  ['Parmesan crust and finish', [
    ['parmesan','½ cup','57 g','finely grated Parmesan, divided'],
    ['panko','½ cup','30 g','panko breadcrumbs'],
    ['crumbOil','1 tbsp','15 ml','olive oil for the breadcrumbs'],
    ['basil','¼ cup','10 g','fresh basil leaves, torn'],
    ['zest','½ tsp','2.5 ml','finely grated lemon zest, optional']
  ]]
];
const steps = [
  {name:'Marinate the chicken',icon:'moon',time:'2–4 hr',
   text:'In a shallow glass or food-grade plastic container, whisk {2 tbsp|30 ml} olive oil, 3 cloves of minced garlic, {1½ tsp|7.5 ml} Italian seasoning, {1 tsp|5 ml} regular paprika, Dijon, <strong>{¼ tsp|1.5 g} fine sea salt</strong> and {½ tsp|2.5 ml} pepper. Save the sauce seasonings for step 3. Coat both sides of the unfolded thighs and lay them flat. Cover tightly and <strong>refrigerate for 2–4 hours</strong> on the bottom shelf at {40°F|4°C} or below. Wash hands and utensils. For best texture, marinate no longer than 24 hours. Cook within 1–2 days of purchase or fridge thawing, including marinade time.',
   items:['thighs','oil','mGarlic','mItalian','paprika','dijon','mSalt','mPepper'],tools:['Shallow glass or food-grade plastic container with a tight lid']},
  {name:'Heat the oven and crisp the bacon',time:'10–15 min',
   text:'Set the rack at <strong>level 3 of 5</strong> from the bottom, about {10 inches|25 cm} below the broiler. Heat the oven to <strong>{425°F|220°C}</strong>. Use a deep, broiler-safe metal {9 × 13-inch|23 × 33 cm} pan. Crisp the bacon in a skillet over medium heat. Drain, crumble and save half for serving. Pour the fat into a heatproof container and wipe out the skillet for the chicken.',
   items:['bacon'],tools:['Broiler-safe metal baking pan','Large skillet','Paper towels']},
  {name:'Start the covered bake',time:'25 min, then check',
   text:'Drain the sun-dried tomatoes. Measure <strong>{¼ cup|28 g}</strong> loosely, then chop finely. In the pan, whisk {1 tbsp|15 ml} tomato paste and <strong>{¼ tsp|1.5 g} fine sea salt</strong> into {3 cups|710 ml} low-sodium stock. Stir in the chopped tomatoes, the other 3 minced garlic cloves, {1 tsp|5 ml} Italian seasoning and {½ tsp|2.5 ml} pepper. Spread the dry orzo evenly under the liquid. Seal tightly with foil and <strong>bake for 25 minutes</strong>. Cook the chicken and prep the vegetables while it bakes.',
   items:['dried','stock','paste','garlic','italian','orzoSalt','pepper','orzo'],portions:{stock:'{3 cups|710 ml} low-sodium stock for the orzo'},tools:['Whisk and foil']},
  {name:'Cook the boneless thighs',time:'During the bake',
   text:'Heat the skillet over medium. Lift the thighs out, let excess marinade drip off and discard it. Lay the thighs flat in a single layer. Cook about 5–7 minutes per side, checking thin pieces early. Reduce the heat if the garlic darkens. Cook each thigh to <strong>{165°F|74°C}</strong> in the thickest part. Transfer with clean tongs to a clean board. Rest briefly and chop into small pieces for step 6.',
   items:['thighs'],portions:{thighs:'Marinated boneless thighs from step 1'},tools:['Skillet','Instant-read thermometer','Clean board and tongs']},
  {name:'Prep the vegetables and check the orzo',time:'Check at 25 min',
   text:'Steam the broccoli for 2 minutes and drain well. For a toddler, steam a few pieces longer until easily mashed and set them aside. Quarter {1 cup|150 g} cherry tomatoes lengthwise and chop the spinach. <strong>At 25 minutes, stir and taste the orzo.</strong> If still hard, cover and bake in 5-minute intervals, adding {¼ cup|60 ml} warm stock only if dry. If tender, move on. Ladle off any deep pools of stock, leaving enough sauce to coat the pasta.',
   items:['broccoli','cherry','spinach','stock'],portions:{stock:'Up to {1 cup|240 ml} reserved stock, only if firm and dry'},tools:['Saucepan and steamer basket','Ladle and heatproof cup']},
  {name:'Fold in the chicken and cream',time:'10–12 min',
   text:'<strong>Check the room in the pan first.</strong> If the pan looks crowded, divide the orzo and remaining ingredients between two oven-safe pans. Leave {½ inch|1.3 cm} below each rim. Stir in {¼ cup|60 ml} cream total, the chopped chicken, broccoli, cherry tomatoes, spinach, half the bacon and {¼ cup|28 g} Parmesan. Add up to {¼ cup|60 ml} more cream only if thick and there’s room. Bake uncovered until the center of each pan reaches <strong>{165°F|74°C}</strong>, about 10–12 minutes. Check smaller pans early.',
   items:['cream','parmesan'],portions:{cream:'{¼ cup|60 ml} whipping cream or heavy cream to start',parmesan:'{¼ cup|28 g} grated Parmesan for the sauce'},tools:['Chopped chicken thighs from step 4','Steamed broccoli, tomatoes and spinach','Half the crumbled bacon','Instant-read thermometer']},
  {name:'Add the Parmesan crumbs',time:'3 min',
   text:'Toss the panko with {1 tbsp|15 ml} olive oil. If any pan is glass or isn’t broiler-safe, toast all the oiled crumbs in a skillet over medium heat, stirring often until golden. Off the heat, mix the crumbs with the remaining {¼ cup|29 g} Parmesan. Sprinkle evenly over the hot orzo.',
   items:['panko','crumbOil'],tools:['Remaining {¼ cup|29 g} Parmesan','Small mixing bowl']},
  {name:'Broil, rest and serve',time:'1–3 min + 10 min rest',
   text:'If you toasted the crumbs in a skillet, skip the broiler. Otherwise, broil the metal pan on high at <strong>level 3 for 1–3 minutes</strong>. Watch closely, check every 30 seconds and remove as soon as golden. <strong>Rest 10 minutes.</strong> Set aside the child’s portion before adding any extra salt or bacon. Choose soft orzo under the crust, shred the chicken, remove chewy bits, mash in the reserved tender broccoli and let cool. Finish adult plates with the remaining bacon, basil, optional zest and chile flakes. Taste before adding any more salt to individual plates.',
   items:['basil','zest','chile'],tools:['Reserved half of the bacon','Oven mitts and heatproof trivet']}
];
