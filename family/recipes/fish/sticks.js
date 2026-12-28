'use strict';
const groups = [
  ['Fish and crumbs', [
    ['fish','2½ lb','1.13 kg','skinless, boneless tilapia fillets','If frozen, remove vacuum packaging before thawing overnight in the refrigerator.'],
    ['panko','3 cups','710 ml','plain panko breadcrumbs','Estimated amount for coating. Have a little extra handy.'],
    ['oil','⅓ cup','80 ml','olive oil','Reserve 1 tbsp (15 ml) for the racks or foil.'],
    ['season','1 tbsp','15 ml','seafood seasoning, such as Old Bay','The seasoning supplies the salt.'],
    ['lemon','1','1','lemon','Zest it first, then cut into wedges.']
  ]],
  ['Breading station', [
    ['flour','½ cup','60 g','all-purpose flour'],
    ['eggs','3','3','large eggs'],
    ['dijon','1 tbsp','15 ml','Dijon mustard']
  ]],
  ['To serve, optional', [
    ['slaw','','','Coleslaw'],
    ['dip','','','Ketchup or tartar sauce']
  ]]
];
const steps = [
  {name:'Dry and sort the fish',time:'10 min',
   text:'For two trays, set the oven racks at <strong>levels 2 and 4 of 5</strong> from the bottom. For one tray, use <strong>level 3</strong>. Heat to <strong>{425°F|220°C}</strong>. Pat fresh or thawed fillets dry, remove any pin bones and cut into strips {1 inch|2.5 cm} wide. Separate thin tail pieces from thick center cuts so you can take them out at different times. Refrigerate while you toast the crumbs. Wash hands, board and knife.',
   items:['fish'],tools:['Two rimmed sheet pans','Oven-safe wire racks or foil','Instant-read thermometer']},
  {name:'Toast the panko first',time:'4–6 min',
   text:'Reserve {1 tbsp|15 ml} of oil for the racks. Stir the remaining oil and panko in a wide skillet over medium heat until <strong>pale gold</strong>, working in batches if crowded. Spread the crumbs on a clean tray to cool. Stir in the seafood seasoning and finely grated lemon zest. Cut the lemon into wedges.',
   items:['panko','oil','season','lemon'],tools:['Wide skillet and fine grater','Shallow dish for crumbs']},
  {name:'Build a thin, even coating',time:'15–20 min',
   text:'Lightly oil oven-safe racks set over the pans, or use oiled foil. For a toddler, leave a small strip plain on its own piece of oiled foil. Put flour in one bowl and beat the eggs with Dijon in another. Dust the remaining strips with flour, tap off any excess, dip in egg and let it drip, then press into panko. Arrange {1 inch|2.5 cm} apart, grouped by thickness. If using fresh or refrigerator-thawed fish, you can freeze half the breaded batch now on a separate lined tray. Discard leftover coatings and wash hands and utensils.',
   items:['flour','eggs','dijon'],tools:['Two shallow bowls','Toasted lemon panko','Reserved oil and prepared pans']},
  {name:'Check the thin pieces first',time:'10–12 min fresh',
   text:'Bake freshly breaded fish for about 10–12 minutes uncovered at <strong>{425°F|220°C}</strong>. Halfway through, swap trays between levels 2 and 4 if using both. Flip any strips on foil. Check thin or plain pieces at <strong>8 minutes</strong>. For sticks frozen after breading, bake straight from frozen and start checking at 15 minutes. Insert a thermometer sideways into the center. Take each piece out as it reaches <strong>{145°F|63°C}</strong>. Thick pieces may need longer.',
   items:[],tools:['Instant-read thermometer','Clean spatula']},
  {name:'Keep the crust crisp',time:'2 min',
   text:'For a toddler, flake the plain fish into tiny pieces, checking again for bones. Let cool. Serve the breaded sticks in one layer with lemon wedges and any slaw or dip on the side.',
   items:['slaw','dip'],tools:['Lemon wedges','Clean spatula']}
];
