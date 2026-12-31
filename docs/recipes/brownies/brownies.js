'use strict';
const groups = [
  ['Chocolate & butter', [
    ['panButter','1 tsp','5 g','softened unsalted butter for the pan and parchment'],
    ['butter','8 tbsp','113 g','unsalted butter for the batter','Cut into chunks.'],
    ['cocoa','2 tbsp','11 g','unsweetened Dutch-process cocoa','Sift out any lumps.'],
    ['bar','2 oz','57 g','unsweetened baking chocolate','Use a 100% cacao bar, finely chopped.']
  ]],
  ['Batter', [
    ['sugar','¾ cup + 2 tbsp','175 g','granulated sugar'],
    ['eggs','2','2','large eggs'],
    ['vanilla','1 tsp','5 ml','vanilla extract'],
    ['salt','¼ tsp','1.5 g','fine table salt'],
    ['flour','¼ cup','31 g','all-purpose flour','Spoon lightly into the cup and level.']
  ]],
  ['Optional crunch', [
    ['nuts','¾ cup','85 g','coarsely chopped walnuts, optional','Omit for a batch to share with a toddler.']
  ]]
];
const steps = [
  {name:'Butter the pan and parchment',time:'5 min',
   text:'Set the rack at <strong>level 3 of 5</strong>, counting from the bottom. Preheat the oven to <strong>{325°F|165°C}</strong>. Use {1 tsp|5 g} softened butter for this step. Rub a little over the bottom and sides of <strong>{an 8-inch|a 20 cm} square light-colored metal pan</strong>. Press in the parchment, leaving two long ends as handles. <strong>Butter the side of the paper that will touch the batter.</strong> Spread the remaining softened butter in a thin, even layer over the bottom, up the sides and into the corners.',
   items:['panButter'],tools:['{8-inch|20 cm} square metal pan','Parchment paper']},
  {name:'Toast the walnuts if using',time:'3–5 min',
   text:'Skip this step if omitting nuts or using pre-toasted walnuts. Spread the chopped walnuts in one layer in a wide, dry skillet without oil or butter. Toast over <strong>medium-low heat for about 3–5 minutes</strong>, stirring constantly. Check early as small pieces brown quickly. As soon as they smell nutty and the cut edges are light gold, tip them onto a cool plate. Let them cool completely before folding into the batter.',
   items:['nuts'],tools:['Wide skillet','Spatula','Cool plate']},
  {name:'Bloom the cocoa',time:'3 min',
   text:'Melt the {8 tbsp|113 g} of butter for the batter in a small saucepan over low heat. Remove it from the heat and whisk the cocoa into the hot butter for 20 seconds. Stir in the chopped chocolate until the mixture is smooth. Let it cool to warm while you whisk the eggs.',
   items:['butter','cocoa','bar'],tools:['Small saucepan','Whisk']},
  {name:'Whisk to a glossy ribbon',time:'2–3 min',
   text:'In a bowl, beat the eggs, {¾ cup plus 2 tbsp|175 g} sugar, vanilla and salt with a hand mixer on medium until glossy and slightly thickened. Lift the beaters. The mixture should leave a brief ribbon on the surface. Slowly whisk in the warm chocolate mixture by hand.',
   items:['eggs','sugar','vanilla','salt'],tools:['Large mixing bowl','Hand mixer or a whisk and a few extra minutes','Warm chocolate mixture']},
  {name:'Fold in the flour',time:'2 min',
   text:'Sprinkle the flour over the bowl. Use a flexible spatula to sweep along the bottom and fold the batter over itself. If using walnuts, fold them in with the last few strokes. Stop as soon as the white streaks disappear. Spread evenly into the corners of the pan. Wait until baked to taste the batter.',
   items:['flour'],tools:['Spatula','Cooled walnuts, if using','Prepared pan']},
  {name:'Bake and check the center',time:'40–50 min',
   text:'Center the pan on <strong>level 3</strong> and bake at <strong>{325°F|165°C}</strong>. Start checking at 40 minutes. The edges should be set and a toothpick in the center should pick up <strong>moist crumbs</strong>. If you see wet batter, check again in 2–3 minutes. A completely dry pick usually means a firmer brownie.',
   items:[],tools:['Toothpick','Oven mitts']},
  {name:'Cool before cutting',time:'About 2 hours',
   text:'Put the pan on a rack and cool completely, about <strong>2 hours</strong>. Lift the slab onto a cutting board using the parchment handles. Gently peel the paper back from the cooled brownies before cutting. Slice into a four-by-four grid for 16 squares, wiping the blade between cuts. For a toddler, offer only small soft pieces from a batch made without nuts.',
   items:[],tools:['Wire rack','Cutting board','Sharp knife']}
];
