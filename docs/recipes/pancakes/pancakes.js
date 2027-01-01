'use strict';

const groups = [
  ['Buttermilk batter', [
    ['flour', '1 cup', '120 g', 'all-purpose flour', 'Spoon into the cup and level the top.'],
    ['powder', '¾ tsp', '3 g', 'baking powder'],
    ['soda', '⅜ tsp', '1.75 g', 'baking soda', 'Use a ¼ teaspoon plus an ⅛ teaspoon.'],
    ['salt', '⅛ tsp', '0.75 g', 'fine salt'],
    ['buttermilk', '1 cup', '240 ml', 'plain cultured buttermilk', 'Shake well before measuring.'],
    ['eggs', '1 large', '1 large', 'egg'],
    ['vanilla', '½ tsp', '2.5 ml', 'vanilla extract'],
    ['melted', '1½ tbsp', '21 g', 'unsalted butter for the batter', 'Melt in step 1 and whisk into the wet ingredients in step 2.'],
    ['oil', '½ tsp', '2.5 ml', 'neutral oil', 'For the skillet, as needed.']
  ]],
  ['Cinnamon butter', [
    ['soft', '2 tbsp', '28.5 g', 'unsalted butter for the topping', 'Soften at room temperature. Keep separate from the batter.'],
    ['cinnamon', '¼ tsp', '0.65 g', 'ground cinnamon'],
    ['sugar', '1½ tsp', '6.5 g', 'packed light brown sugar', 'Optional, for the adult portion only.']
  ]],
  ['Optional fruit', [
    ['banana', '½ medium', '½ medium', 'ripe banana', 'Choose one with a few brown spots.']
  ]]
];

const steps = [
  {
    name: 'Melt the butter for the batter', time: '3 min',
    text: 'Melt {1½ tbsp|21 g} of unsalted butter in short microwave bursts. Let it cool until just warm. Leave the separate {2 tbsp|28.5 g} for the cinnamon topping unmelted. In a large bowl, whisk together the flour, baking powder, baking soda and salt, breaking up any clumps of soda.',
    items: ['melted', 'flour', 'powder', 'soda', 'salt'],
    tools: ['Microwave-safe cup', 'Large bowl', 'Whisk']
  },
  {
    name: 'Whisk in the melted butter, then fold', time: '2 min',
    text: 'Whisk the buttermilk, egg and vanilla in a second bowl. Slowly whisk in all {1½ tbsp|21 g} of melted butter from step 1. Pour this mixture into the dry ingredients. Fold from the bottom just until the last dry streak disappears. Leave small lumps alone. Never taste raw batter. Wash your hands and any utensils that touched it.',
    items: ['buttermilk', 'eggs', 'vanilla', 'melted'],
    portions: {melted: '<b>{1½ tbsp|21 g}</b> melted butter from step 1'},
    tools: ['Medium bowl', 'Whisk', 'Flexible spatula']
  },
  {
    name: 'Rest the batter and make the cinnamon butter', time: '10 min',
    text: 'Leave the batter undisturbed for 10 minutes. In a small bowl, beat the separate {2 tbsp|28.5 g} of softened butter with the cinnamon until fluffy. Use this butter only as a topping. Set aside {½ tsp|2.5 g} for the toddler before beating the optional brown sugar into the rest. During the last 3 minutes, warm a lightly oiled {12-inch|30 cm} nonstick skillet over medium-low heat.',
    items: ['soft', 'cinnamon', 'sugar', 'oil'],
    tools: ['Small bowl', 'Fork', '{12-inch|30 cm} nonstick skillet', 'Pastry brush']
  },
  {
    name: 'Watch for bubbles', time: '2–3 min per batch',
    text: 'The batter should fall in thick ribbons. If it barely drops from the spoon, gently fold in {1½ tsp|7.5 ml} of water. Scoop {¼ cup|60 ml} per pancake, leaving space for three {4-inch|10 cm} rounds. Cook until the edges look matte, bubbles pop and leave little holes, and the bottoms are golden.',
    items: [], tools: ['{¼-cup measure|60 ml scoop}', 'Thin turner']
  },
  {
    name: 'Flip once and check the middle', time: '1–2 min per batch',
    text: 'Turn each pancake gently and let it puff without pressing. Cook until golden underneath. Split the thickest one at the center. The crumb should be springy and fully set. If you see wet batter, lower the heat and cook a little longer. Transfer to a clean plate. Repeat steps 4 and 5 for the remaining batter, about 2–3 batches in all.',
    items: [], tools: ['Thin turner', 'Clean plate', 'Table knife']
  },
  {
    name: 'Spread the butter while warm', time: '2 min',
    text: 'Spread a little reserved unsweetened cinnamon butter on a soft pancake for the toddler. Cut into small, easy-to-chew pieces and let cool. If using banana, mash some for the toddler and slice the rest for the table. Serve seated upright with close supervision. Spoon the remaining cinnamon butter over warm stacks and add banana if you like.',
    items: ['banana'], tools: ['Fork', 'Table knife', 'Serving plates']
  },
  {
    name: 'Save any extras', time: 'After breakfast',
    text: 'Refrigerate plain pancakes and butter separately in shallow, covered containers within 2 hours, or 1 hour above {90°F|32°C}. Keep at {40°F|4°C} or colder and use within 3–4 days. Reheat pancakes until the center reaches {165°F|74°C}. Let the toddler portion cool again before serving.',
    items: [], tools: ['Shallow containers', 'Food thermometer']
  }
];
