'use strict';
const groups = [
  ['Brown butter base', [
    ['brown','⅔ cup','132 g','dark brown sugar','Pack firmly if measuring by volume.'],
    ['sugar','½ cup','99 g','granulated sugar'],
    ['butter','9 tbsp','128 g','unsalted butter'],
    ['eggs','2','2','large eggs'],
    ['vanilla','1 tbsp','15 ml','vanilla extract']
  ]],
  ['Dry ingredients', [
    ['flour','2½ cups + 1 tbsp','319 g','all-purpose flour','Spoon lightly into the cup and level. Use the weight if you have a scale.'],
    ['powder','1½ tsp','7.5 ml','baking powder'],
    ['soda','½ tsp','2.5 ml','baking soda'],
    ['salt','1 tsp','6 g','fine table salt']
  ]],
  ['Chocolate & nuts', [
    ['walnuts','2 cups','210 g','walnut halves','Measure before breaking them up. Skip toasting if already toasted.'],
    ['chips','1½ cups (9 oz)','255 g','semisweet chocolate chips','Use standard-size chips for both chocolates.'],
    ['dark','½ cup (3 oz)','85 g','dark chocolate chips']
  ]]
];
const steps = [
  {name:'Toast the walnut halves',time:'8–10 min',
   text:'Skip this step for pre-toasted nuts. Set the rack at <strong>level 3 of 5</strong> from the bottom and preheat to <strong>{350°F|175°C}</strong>. Spread the walnut halves in one layer on a dry rimmed sheet pan. No oil or butter needed. Toast for <strong>8–10 minutes</strong>, stirring halfway. Check at 7 minutes. As soon as the nuts smell fragrant and the pale ridges turn light gold, tip them onto a cool plate. Turn off the oven and let the nuts cool.',
   items:['walnuts'],tools:['Rimmed sheet pan','Spatula','Cool plate']},
  {name:'Brown the butter',time:'4–5 min',
   text:'Combine the sugars in a heatproof bowl. Melt the butter in a {10-inch|25 cm} skillet over medium-high heat. Swirl the pan and scrape the bottom until the specks are deep gold and smell nutty, about 1–3 minutes after melting.',
   items:['brown','sugar','butter'],tools:['Heatproof bowl','{10-inch|25 cm} skillet','Heatproof spatula']},
  {name:'Cool the butter and prep the nuts',time:'5 min',
   text:'Immediately whisk the butter and all its browned bits into the sugars. Cool at least <strong>5 minutes</strong>, until just warm so the eggs will stay smooth. Meanwhile, whisk flour, baking powder, baking soda and salt in a second bowl. Once cool, break the toasted nuts into {¼–½-inch|6–13 mm} pieces.',
   items:['flour','powder','soda','salt'],tools:['Toasted walnuts','Whisk','Second bowl']},
  {name:'Mix the dough',time:'5 min',
   text:'Whisk the eggs and vanilla into the butter mixture until smooth. Fold in the dry ingredients with a flexible spatula until no flour shows. Fold in both kinds of chips and the cooled walnuts. Keep raw dough away from children and wait until baked to taste it.',
   items:['eggs','vanilla','chips','dark'],tools:['Prepared walnuts and flour mixture','Flexible spatula']},
  {name:'Shape eight tall mounds',time:'5 min',
   text:'Line a light-colored sheet pan with parchment. Divide the dough into eight equal parts by weight, about {5¾–6 oz|165–170 g} each, or divide in half three times by hand. Shape <strong>8 tall, rough mounds</strong> and space them apart on the tray. Leave the tops craggy and resist pressing them flat.',
   items:[],tools:['Rimmed baking sheet','Parchment paper','Kitchen scale, optional']},
  {name:'Chill overnight',time:'8–12 hr',icon:'moon',
   text:'Chill the mounds on the tray for <strong>8–12 hours</strong> at {40°F|4°C} or colder. Cover loosely to protect the dough. After chilling, bake now or seal any extra portions and freeze them for another day.',
   items:[],tools:['Refrigerator space for one tray']},
  {name:'Set up two trays',time:'Preheat',icon:'therm',
   text:'Set the rack at <strong>level 3 of 5</strong> from the bottom and preheat to <strong>{350°F|175°C}</strong>. Line a second light-colored pan with parchment. Arrange four cold dough balls on each tray, {3 inches|7.5 cm} apart. Keep the second tray refrigerated while the first bakes.',
   items:[],tools:['Second rimmed baking sheet','Parchment paper']},
  {name:'Bake one tray at a time',time:'22 min per tray',
   text:'Center one tray at a time on <strong>level 3</strong>. Rotate it front to back at 11 minutes. Start checking at 20 minutes. Look for set edges, a deep gold top and a soft center with no glossy raw dough, usually around <strong>22 minutes</strong>. Set the pan on a wire rack and repeat with the second tray.',
   items:[],tools:['Oven mitts','Wire cooling racks']},
  {name:'Let the centers set',time:'1 hour',
   text:'Leave the cookies on their pans on the racks for <strong>1 full hour</strong> after each batch comes out. The soft centers will firm up as they cool. Keep these chunky walnut cookies for older eaters. Nut pieces can be a choking hazard for toddlers.',
   items:[],tools:['Spatula for serving']}
];
