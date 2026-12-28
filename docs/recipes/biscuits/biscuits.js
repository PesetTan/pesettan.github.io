'use strict';
const groups = [
  ['Dry ingredients', [
    ['flour','2 cups','250 g','all-purpose flour','Spoon into the cup and level. Keep a little extra for the counter.'],
    ['powder','1 tbsp','12 g','double-acting baking powder'],
    ['soda','¼ tsp','1.2 g','baking soda'],
    ['salt','¾ tsp','4.5 g','fine table salt']
  ]],
  ['Keep cold', [
    ['butter','6 tbsp','85 g','unsalted butter','Very cold, cut into small cubes.'],
    ['milk','¾ cup','180 ml','cultured buttermilk','Have a little extra for brushing and adjusting the dough.']
  ]],
  ['To serve', [
    ['gravy','1½–2 cups','360–480 ml','leftover gravy','Use promptly chilled gravy within 1–2 days. Reheat only enough for the biscuits you plan to serve.']
  ]]
];
const steps = [
  {name:'Heat the oven',time:'Preheat',icon:'therm',
   text:'Set the rack at <strong>level 4 of 5</strong>, counting from the bottom. Leave space below the top heating element. Preheat to <strong>{425°F|220°C}</strong>. Line a metal sheet pan with parchment rated for that temperature. Keep butter and buttermilk cold. Check that the gravy was refrigerated promptly and kept at {40°F|4°C} or colder. Discard it if unsure.',
   items:[],tools:['Sheet pan','Baking parchment']},
  {name:'Leave flecks of butter',time:'4 min',
   text:'Whisk the flour, baking powder, baking soda and salt in a large bowl. Toss in the butter. Cut it in with a pastry blender or pinch it quickly between your fingertips. Stop when you see a mix of crumbs and <strong>pea-size pieces</strong>.',
   items:['flour','powder','soda','salt','butter'],tools:['Large bowl','Whisk','Pastry blender or your fingertips']},
  {name:'Bring the dough together',time:'2 min',
   text:'Pour in the cold buttermilk and toss with a fork until the dough looks shaggy. Squeeze a handful. If it falls apart and dry flour remains, add extra buttermilk <strong>{1 tbsp|15 ml} at a time</strong> until it holds. Stop mixing while it still looks rough. Wait until baked to taste it.',
   items:['milk'],tools:['Fork']},
  {name:'Fold twice for layers',time:'3 min',
   text:'Tip the dough onto a lightly floured counter. Pat into a rectangle, then fold the left third in and the right third over it, like a letter. Turn a quarter turn, pat it flat and repeat the fold once. Use a light touch so the butter stays in thin, separate pieces.',
   items:[],tools:['Lightly floured counter','Bench scraper, optional']},
  {name:'Cut six biscuits',time:'3 min',
   text:'Pat to about <strong>{¾ inch|2 cm} thick</strong>, roughly {6 × 8 inches|15 × 20 cm}. Cut straight down with a sharp knife to make two rows of three. Transfer to the pan about {1 inch|2.5 cm} apart for crisp edges. Brush just the tops with a little extra buttermilk.',
   items:[],tools:['Sharp knife','Prepared pan','Pastry brush and a splash of buttermilk']},
  {name:'Bake until golden',time:'15–20 min',
   text:'Center the tray on <strong>level 4</strong>, one above the middle. Bake at <strong>{425°F|220°C}</strong>. Move on to the gravy while the biscuits bake. Check them at 15 minutes. Look for golden tops and browned bottoms. Split one at a seam to check that the center looks fluffy with no wet streaks. Give it another 2 minutes if needed.',
   items:[],tools:['Oven mitts','Cooling rack']},
  {name:'Reheat the gravy',time:'While baking',
   text:'Once the tray is in the oven, warm the gravy in a small saucepan over medium heat, stirring often. If it has thickened, whisk in a splash of water. Bring it to a <strong>full boil</strong> and check it reaches at least <strong>{165°F|74°C}</strong> throughout. Keep hot until serving and stir again before spooning it over the biscuits.',
   items:['gravy'],tools:['Small saucepan','Whisk','Food thermometer']},
  {name:'Split and serve',time:'2 min',
   text:'Rest the biscuits for a couple of minutes on a rack. Pull them apart at a natural seam with a fork. Set both halves cut side up and spoon {¼–⅓ cup|60–80 ml} of hot gravy over each split biscuit <strong>just before eating</strong>. For a toddler, moisten small, soft pieces of the center with a little smooth gravy. Let cool before serving.',
   items:[],tools:['Fork','Ladle','Warm biscuits and hot gravy']}
];

const comparison = document.getElementById('comparison');
const scaleButtons = comparison.querySelectorAll('button[data-scale]');
const scaleNote = document.getElementById('scale-note');
const perNote = scaleNote.textContent;
scaleButtons.forEach(button => button.addEventListener('click', () => {
  const isBatch = button.dataset.scale === 'batch';
  scaleButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  comparison.classList.toggle('original', isBatch);
  scaleNote.textContent = isBatch
    ? 'Flour, fat and dairy are shown for the original batch in each recipe.'
    : perNote;
}));
