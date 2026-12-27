'use strict';
const groups = [
  ['Fish and crumbs', [
    ['fish','2½ lb','1.13 kg','skinless, boneless tilapia fillets','Thaw first if using frozen fish.'],
    ['panko','3 cups','710 ml','plain panko breadcrumbs','Estimated amount for coating. Have a little extra handy.'],
    ['oil','⅓ cup','80 ml','olive oil','Reserve a spoonful for the racks.'],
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
   text:'For two trays, set the oven racks at <strong>levels 2 and 4 of 5</strong> from the bottom. For one tray, use <strong>level 3</strong>. Heat to <strong>{425°F|220°C}</strong>. Pat the fish very dry and check for bones. Cut into {1-inch|2.5 cm} strips. Separate thin tail pieces from thick center cuts so you can take them out at different times. Refrigerate while you toast the crumbs. Wash your hands, board and knife.',
   items:['fish'],tools:['Two rimmed sheet pans','Oven-safe wire racks or foil','Instant-read thermometer']},
  {name:'Toast the panko first',time:'4–6 min',
   text:'Reserve {1 tbsp|15 ml} of oil for the racks. Stir the remaining oil and panko in a wide skillet over medium heat until <strong>pale gold</strong>, working in batches if crowded. Spread out to cool. Stir in the seafood seasoning and finely grated lemon zest. Cut the lemon into wedges.',
   items:['panko','oil','season','lemon'],tools:['Wide skillet and fine grater','Shallow dish for crumbs']},
  {name:'Build a thin, even coating',time:'15–20 min',
   text:'Lightly oil oven-safe racks set over the pans, or use oiled foil. Put the flour in one bowl. Beat the eggs with Dijon in another. Dust each strip with flour, tap off any excess, dip in egg and let it drip, then press into panko. Arrange {1 inch|2.5 cm} apart, grouped by thickness. Discard any leftover breading and wash your hands.',
   items:['flour','eggs','dijon'],tools:['Two shallow bowls','Toasted lemon panko','Reserved oil and prepared pans']},
  {name:'Check the thin pieces first',time:'10–12 min',
   text:'Bake uncovered at <strong>{425°F|220°C}</strong>. If using two trays, swap them between levels 2 and 4 halfway through. If baking on foil, flip the sticks then too. Start checking thin pieces at <strong>8 minutes</strong>. Insert a thermometer sideways into the center. Take each piece out as it reaches <strong>{145°F|63°C}</strong>. Thick pieces may need longer.',
   items:[],tools:['Instant-read thermometer','From frozen, begin checking at 15 minutes and cook to {145°F|63°C}.']},
  {name:'Keep the crust crisp',time:'2 min',
   text:'Transfer to a clean rack or serve immediately in a single layer. Keep the slaw and dip on the side. Squeeze lemon over the fish only when you are ready to eat.',
   items:['slaw','dip'],tools:['Lemon wedges','Clean spatula']}
];
