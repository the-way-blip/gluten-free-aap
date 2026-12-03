/**
 * Original gluten-free holiday recipes for /holiday.
 * Written for this site. Ratios follow familiar home versions, with the wheat
 * swapped for a 1-to-1 gluten-free blend or a naturally gluten-free thickener.
 */

import { GLUTEN_TERMS } from "./gluten-reference";

export type HolidayCategory = "dessert" | "dinner" | "breakfast";

export type HolidaySwap = {
  instead: string;
  use: string;
  /** Exact term from the ingredient guide, when we have a page for it. */
  term?: string;
};

export type HolidayIngredient = {
  quantity: string;
  name: string;
};

export type HolidayRecipe = {
  slug: string;
  /** Short name for cards. */
  name: string;
  /** Visible H1. */
  h1: string;
  seoTitle: string;
  description: string;
  emoji: string;
  category: HolidayCategory;
  yieldLabel: string;
  prepMinutes: number;
  cookMinutes: number;
  totalMinutes: number;
  cuisine: string;
  recipeCategory: string;
  keywords: string;
  summary: string;
  glutenHides: string[];
  swaps: HolidaySwap[];
  /** True when the method depends on a 1-to-1 blend that already has gum. */
  flourBlend: boolean;
  ingredients: HolidayIngredient[];
  steps: string[];
  crossContact: string[];
  /** Exact gluten-guide terms, for links from /gf pages. */
  terms: string[];
};

export const HOLIDAY_SECTIONS: { id: HolidayCategory; label: string }[] = [
  { id: "dessert", label: "Cookies, pies, and sweets" },
  { id: "dinner", label: "The holiday meal" },
  { id: "breakfast", label: "Breakfast and something to sip" },
];

const BLEND = "1-to-1 gluten-free flour blend that already lists xanthan or guar gum";

export const HOLIDAY_RECIPES: HolidayRecipe[] = [
  {
    slug: "christmas-sugar-cookies",
    name: "Sugar cookies",
    h1: "Gluten-free Christmas sugar cookies",
    seoTitle: "Gluten-Free Christmas Sugar Cookies | Sift",
    description:
      "Roll-out Christmas sugar cookies with a 1-to-1 gluten-free flour blend, plus where wheat hides in sprinkles and shared tools.",
    emoji: "🍪",
    category: "dessert",
    yieldLabel: "24 cookies",
    prepMinutes: 25,
    cookMinutes: 11,
    totalMinutes: 100,
    cuisine: "American",
    recipeCategory: "Dessert",
    keywords: "gluten free christmas cookies, gluten free sugar cookies",
    summary:
      "A roll-out sugar cookie for the cutters that only come out in December. The dough uses a 1-to-1 gluten-free blend in place of wheat flour, chills so it rolls, and bakes pale at the edge.",
    glutenHides: [
      "Wheat flour is the structure of a classic sugar cookie. All-purpose, cake, and pastry flour are all wheat.",
      "Some colored sugars and sprinkles list wheat starch. Read that small label the way you read the flour bag.",
      "A family recipe that starts from a boxed sugar-cookie mix is wheat unless the box says gluten-free.",
    ],
    swaps: [
      { instead: "All-purpose flour", use: `The same volume of a ${BLEND}.`, term: "Wheat" },
      {
        instead: "A blend with no gum",
        use: "Add 3/4 teaspoon xanthan gum per cup of flour. Skip the extra gum if the blend already has it.",
        term: "Xanthan gum",
      },
      {
        instead: "Sprinkles you have not read",
        use: "Colored sugar or sprinkles with no wheat, barley, or rye on the label.",
      },
    ],
    flourBlend: true,
    ingredients: [
      { quantity: "2 1/4 cups", name: "1-to-1 gluten-free flour blend, spooned and leveled" },
      { quantity: "1/2 tsp", name: "baking powder labeled gluten-free" },
      { quantity: "1/4 tsp", name: "salt" },
      { quantity: "3/4 cup (170 g)", name: "unsalted butter, softened" },
      { quantity: "3/4 cup (150 g)", name: "sugar" },
      { quantity: "1", name: "large egg" },
      { quantity: "2 tsp", name: "vanilla extract" },
    ],
    steps: [
      "Heat the oven to 350°F. Line two baking sheets with parchment.",
      "Whisk the flour blend, baking powder, and salt.",
      "Beat the butter and sugar until creamy. Beat in the egg and vanilla. Add the dry ingredients and mix until a soft dough forms. If it crumbles and will not hold, add milk 1 teaspoon at a time.",
      "Pat the dough into a disk, wrap it, and chill at least 1 hour. Gluten-free dough tears when it is warm.",
      "Roll between two sheets of parchment to a scant 1/4 inch. Cut shapes. Reroll scraps once. Bake 9 to 11 minutes, until the edges are just set and the centers still look pale.",
      "Cool on the sheet for 5 minutes, then move to a rack. Decorate with a glaze of powdered sugar and milk, or with sprinkles you have checked, after the cookies are fully cool.",
    ],
    crossContact: [
      "Roll on a counter that has been washed since the last wheat dough. Flour dust stays in the air and in the cracks of a wooden board.",
      "Use a clean rolling pin, cutters, and a butter stick that has not had a wheat knife dragged through it.",
      "If someone is baking wheat cookies in the same kitchen, bake yours first, or wipe the oven handle and use a clean sheet.",
    ],
    terms: ["Wheat", "Xanthan gum"],
  },
  {
    slug: "gingerbread-cookies",
    name: "Gingerbread",
    h1: "Gluten-free gingerbread cookies",
    seoTitle: "Gluten-Free Gingerbread Cookies | Sift",
    description:
      "Gluten-free gingerbread cookies with molasses, ginger, and a 1-to-1 flour blend, plus the malt check that keeps barley out.",
    emoji: "🎄",
    category: "dessert",
    yieldLabel: "about 30 cookies",
    prepMinutes: 25,
    cookMinutes: 10,
    totalMinutes: 95,
    cuisine: "American",
    recipeCategory: "Dessert",
    keywords: "gluten free gingerbread, gluten free gingerbread cookies",
    summary:
      "Dark, spicy cut-out gingerbread that holds a shape. Molasses is the flavor. Malt syrup is a different product, and that is the one to leave out.",
    glutenHides: [
      "Classic gingerbread is wheat flour, molasses, and spice. The flour is the gluten.",
      "Molasses is boiled sugar cane. Malt syrup and malt extract are barley. They are not interchangeable, even though both are dark and sweet.",
      "A gingerbread house kit, or a spice mix from a packet, can add wheat flour as a carrier.",
    ],
    swaps: [
      { instead: "All-purpose flour", use: `Equal volume of a ${BLEND}.`, term: "Wheat" },
      { instead: "Malt syrup", use: "Unsulphured molasses. Do not substitute malt.", term: "Malt" },
      {
        instead: "Extra structure",
        use: "The xanthan already in a 1-to-1 blend. Add 3/4 teaspoon per cup only when the blend has none.",
        term: "Xanthan gum",
      },
    ],
    flourBlend: true,
    ingredients: [
      { quantity: "2 1/2 cups", name: "1-to-1 gluten-free flour blend" },
      { quantity: "1 tsp", name: "baking soda" },
      { quantity: "1/4 tsp", name: "salt" },
      { quantity: "2 tsp", name: "ground ginger" },
      { quantity: "1 tsp", name: "ground cinnamon" },
      { quantity: "1/4 tsp", name: "ground cloves" },
      { quantity: "1/4 tsp", name: "ground nutmeg" },
      { quantity: "6 tbsp", name: "unsalted butter, softened" },
      { quantity: "1/2 cup", name: "packed brown sugar" },
      { quantity: "1/2 cup", name: "unsulphured molasses" },
      { quantity: "1", name: "large egg" },
      { quantity: "1 tsp", name: "vanilla extract" },
    ],
    steps: [
      "Whisk the flour blend, baking soda, salt, and spices.",
      "Beat the butter and brown sugar. Beat in the molasses, egg, and vanilla. Mix in the dry ingredients. The dough will be soft and sticky.",
      "Divide in half, wrap, and chill at least 1 hour.",
      "Heat the oven to 350°F. Roll between parchment to about 1/4 inch. Cut shapes and move them on the parchment to a sheet.",
      "Bake 8 to 10 minutes, until the edges are firm and the centers still give slightly. Cool on the sheet for 5 minutes.",
    ],
    crossContact: [
      "Spice jars get wheat flour on the threads when someone measures flour and then reaches for cinnamon. Wipe the jar, or measure spices first.",
      "Icing bags and gel colors are usually fine, but read them. A shared piping tip from a wheat cookie is not.",
      "Let the cookies cool on a rack that is not sitting under a shelf of wheat flour.",
    ],
    terms: ["Wheat", "Xanthan gum", "Malt"],
  },
  {
    slug: "pecan-pie",
    name: "Pecan pie",
    h1: "Gluten-free pecan pie",
    seoTitle: "Gluten-Free Pecan Pie Recipe | Sift",
    description:
      "Gluten-free pecan pie with a press-in crust and light corn syrup, not barley malt, plus the usual wheat swaps.",
    emoji: "🥧",
    category: "dessert",
    yieldLabel: "8 servings",
    prepMinutes: 25,
    cookMinutes: 55,
    totalMinutes: 80,
    cuisine: "American",
    recipeCategory: "Dessert",
    keywords: "gluten free pecan pie",
    summary:
      "The filling of a pecan pie is eggs, sugar, corn syrup, butter, and pecans. The crust is where the wheat is. This one uses a press-in gluten-free crust, which is sturdier than a rolled one.",
    glutenHides: [
      "A standard pie crust is wheat flour and butter. A graham or cookie crust is wheat too.",
      "Light corn syrup is a corn product. Barley malt syrup is not a substitute, even in a family card that just says syrup.",
      "A few pecan halves are packed with a wheat-containing flavor dust. Plain pecans list pecans and maybe salt.",
    ],
    swaps: [
      { instead: "Wheat pie crust", use: "A press-in crust from a 1-to-1 gluten-free blend.", term: "Wheat" },
      { instead: "Graham cracker crust", use: "Skip it, or crush cookies that are labeled gluten-free.", term: "Graham crackers" },
      { instead: "Malt syrup", use: "Light corn syrup, which is made from corn.", term: "Malt" },
    ],
    flourBlend: true,
    ingredients: [
      { quantity: "1 1/4 cups", name: "1-to-1 gluten-free flour blend" },
      { quantity: "1 tbsp", name: "sugar" },
      { quantity: "1/2 tsp", name: "salt" },
      { quantity: "1/2 cup", name: "cold unsalted butter, cubed" },
      { quantity: "2 to 3 tbsp", name: "ice water" },
      { quantity: "3", name: "large eggs" },
      { quantity: "2/3 cup", name: "packed brown sugar" },
      { quantity: "1 cup", name: "light corn syrup" },
      { quantity: "3 tbsp", name: "unsalted butter, melted" },
      { quantity: "1 tsp", name: "vanilla extract" },
      { quantity: "1/4 tsp", name: "salt" },
      { quantity: "1 1/2 cups", name: "pecan halves" },
    ],
    steps: [
      "Heat the oven to 350°F. Stir the flour blend, 1 tablespoon sugar, and 1/2 teaspoon salt. Cut in the cold butter until the mix looks like coarse sand. Add ice water a spoon at a time until it holds when squeezed.",
      "Press the dough into a 9-inch pie plate, across the bottom and up the sides. Prick with a fork. Bake 12 minutes. It may crack; press the cracks shut with the back of a spoon while it is still warm.",
      "Whisk the eggs, brown sugar, corn syrup, melted butter, vanilla, and 1/4 teaspoon salt. Stir in the pecans. Pour into the warm crust.",
      "Bake 45 to 55 minutes, until the edges are puffed and the center still wobbles slightly. Tent with foil if the crust darkens.",
      "Cool completely before slicing. The center finishes setting as it cools. A hot slice will run, which is the custard, not a failed crust.",
    ],
    crossContact: [
      "Press the crust with clean hands. Wheat flour under a fingernail is enough to matter at a strict table.",
      "Use a pie plate that has been washed, not a glass plate that still has crumbs from last night's wheat pie.",
      "Serve with a knife that has not cut the wheat rolls.",
    ],
    terms: ["Wheat", "Xanthan gum", "Graham crackers", "Malt"],
  },
  {
    slug: "pumpkin-pie",
    name: "Pumpkin pie",
    h1: "Gluten-free pumpkin pie",
    seoTitle: "Gluten-Free Pumpkin Pie Recipe | Sift",
    description:
      "Gluten-free pumpkin pie from pumpkin puree, not pie filling, with a press-in crust and no graham crackers.",
    emoji: "🎃",
    category: "dessert",
    yieldLabel: "8 servings",
    prepMinutes: 25,
    cookMinutes: 60,
    totalMinutes: 85,
    cuisine: "American",
    recipeCategory: "Dessert",
    keywords: "gluten free pumpkin pie",
    summary:
      "Pumpkin puree, eggs, milk, and spice are naturally free of gluten. The crust, a graham crust, and a can of pumpkin pie filling are the places wheat shows up.",
    glutenHides: [
      "Pumpkin pie filling is not the same as pumpkin puree. Some fillings are thickened with wheat flour.",
      "A graham cracker crust is wheat. So is a crust made from gingersnaps, unless those cookies are gluten-free.",
      "Pumpkin pie spice is usually just spices. A gravy-style packet or a latte mix with the same name can be different. Read it.",
    ],
    swaps: [
      { instead: "Wheat crust or graham crust", use: "The press-in gluten-free crust from the pecan pie, or the one below.", term: "Graham crackers" },
      { instead: "Pumpkin pie filling", use: "A can of 100% pumpkin puree, and the spices listed here." },
      {
        instead: "Flour in a family filling",
        use: "1 tablespoon cornstarch if you need a thickener. This version sets without it.",
        term: "Cornstarch",
      },
    ],
    flourBlend: true,
    ingredients: [
      { quantity: "1 1/4 cups", name: "1-to-1 gluten-free flour blend" },
      { quantity: "1 tbsp", name: "sugar" },
      { quantity: "1/2 tsp", name: "salt" },
      { quantity: "1/2 cup", name: "cold unsalted butter, cubed" },
      { quantity: "2 to 3 tbsp", name: "ice water" },
      { quantity: "1 can (15 oz)", name: "100% pumpkin puree" },
      { quantity: "3/4 cup", name: "packed brown sugar" },
      { quantity: "2", name: "large eggs" },
      { quantity: "1 cup", name: "evaporated milk" },
      { quantity: "1 tsp", name: "ground cinnamon" },
      { quantity: "1/2 tsp", name: "ground ginger" },
      { quantity: "1/4 tsp", name: "ground nutmeg" },
      { quantity: "1/4 tsp", name: "ground cloves" },
      { quantity: "1/2 tsp", name: "salt" },
    ],
    steps: [
      "Heat the oven to 425°F. Make the crust as for the pecan pie: cut the butter into the flour blend, sugar, and 1/2 teaspoon salt, add ice water, and press into a 9-inch pie plate. Bake 10 minutes.",
      "Whisk the pumpkin, brown sugar, eggs, evaporated milk, spices, and 1/2 teaspoon salt until smooth.",
      "Pour into the crust. Bake 15 minutes at 425°F. Lower the heat to 350°F and bake 40 to 50 minutes more, until the edges are set and the center still jiggles in a small circle.",
      "Cool on a rack for at least 2 hours. The slice holds once the custard has cooled.",
    ],
    crossContact: [
      "Open a new can. Do not use a spoon that just stirred a wheat gravy.",
      "Evaporated milk is usually fine. A flavored coffee creamer is a different product. Use the plain can.",
      "Whipped cream from a tub can be fine, and it can also carry cookie pieces. Plain cream you whip yourself is the simpler plate.",
    ],
    terms: ["Wheat", "Xanthan gum", "Cornstarch", "Graham crackers"],
  },
  {
    slug: "yule-log",
    name: "Yule log",
    h1: "Gluten-free yule log",
    seoTitle: "Gluten-Free Yule Log Recipe | Sift",
    description:
      "A gluten-free yule log with a cocoa sponge, cream filling, and chocolate frosting, plus a malt check on the bar.",
    emoji: "🎂",
    category: "dessert",
    yieldLabel: "10 slices",
    prepMinutes: 40,
    cookMinutes: 12,
    totalMinutes: 90,
    cuisine: "French",
    recipeCategory: "Dessert",
    keywords: "gluten free yule log, gluten free buche de noel",
    summary:
      "A bûche de Noël is a thin chocolate sponge, rolled around cream and finished with a chocolate coat. Eggs do the rising. You only need a little flour, and that little bit has to be gluten-free.",
    glutenHides: [
      "The sponge in a classic yule log is wheat flour and cocoa. Some bakery versions also brush the cake with a syrup made from a wheat beer.",
      "Many chocolate bars and chips list barley malt. Plain cocoa powder usually does not. Read the bar, not the cocoa tin alone.",
      "A yule log from the bakery case is a wheat cake unless that bakery tells you otherwise, in writing, for that cake.",
    ],
    swaps: [
      { instead: "Cake flour", use: "1/4 cup of a 1-to-1 gluten-free blend, folded into whipped eggs.", term: "Wheat" },
      { instead: "Chocolate with malt", use: "A bar whose label does not list wheat, barley, rye, or malt.", term: "Malt" },
      {
        instead: "A blend with no gum",
        use: "1/4 teaspoon xanthan gum in the sponge. Skip it when the blend already includes gum.",
        term: "Xanthan gum",
      },
    ],
    flourBlend: true,
    ingredients: [
      { quantity: "4", name: "large eggs, at room temperature" },
      { quantity: "1/2 cup", name: "sugar" },
      { quantity: "1 tsp", name: "vanilla extract" },
      { quantity: "1/3 cup", name: "unsweetened cocoa powder" },
      { quantity: "1/4 cup", name: "1-to-1 gluten-free flour blend" },
      { quantity: "1/4 tsp", name: "salt" },
      { quantity: "1 cup", name: "cold heavy cream" },
      { quantity: "2 tbsp", name: "powdered sugar" },
      { quantity: "1/2 tsp", name: "vanilla extract" },
      { quantity: "6 oz", name: "chocolate with no malt on the label, chopped" },
      { quantity: "1/2 cup", name: "heavy cream" },
      { quantity: "1 tbsp", name: "unsalted butter" },
    ],
    steps: [
      "Heat the oven to 350°F. Line a 10-by-15-inch jelly-roll pan with parchment.",
      "Beat the eggs, 1/2 cup sugar, and 1 teaspoon vanilla on high for 3 to 5 minutes, until the mixture is thick and pale and a ribbon of batter sits on the surface for a moment.",
      "Sift the cocoa, flour blend, and salt over the eggs. Fold gently until you see no dry streaks. Spread evenly in the pan.",
      "Bake 10 to 12 minutes, until the top springs back. Do not overbake or the roll will crack.",
      "Dust a clean towel with cocoa. Turn the cake onto the towel, peel off the parchment, and roll the cake up in the towel from a short side. Cool completely.",
      "Whip 1 cup cream with the powdered sugar and 1/2 teaspoon vanilla to soft peaks. Unroll the cake, spread the cream, and roll it back up without the towel. Set the seam underneath.",
      "Heat 1/2 cup cream until steaming. Pour it over the chopped chocolate and butter. Stir until smooth. Cool until it is thick enough to spread, then cover the log. Drag a fork through the coat so it looks like bark. Chill until you serve it.",
    ],
    crossContact: [
      "Powdered sugar in the US is usually milled with cornstarch, not wheat. If the label is unclear, use a bag marked gluten-free, or dust the towel with cocoa only.",
      "A stand mixer bowl that just whipped a wheat batter needs a wash, including under the beater.",
      "Chocolate chips from a shared jar at a cookie exchange are a guess. Start from a bar you opened.",
    ],
    terms: ["Wheat", "Xanthan gum", "Malt"],
  },
  {
    slug: "fruitcake",
    name: "Fruitcake",
    h1: "Gluten-free fruitcake",
    seoTitle: "Gluten-Free Fruitcake Recipe | Sift",
    description:
      "A lighter gluten-free fruitcake loaf with dried fruit you can read, no beer, and no barley malt in the batter.",
    emoji: "🍰",
    category: "dessert",
    yieldLabel: "1 loaf, about 10 slices",
    prepMinutes: 25,
    cookMinutes: 75,
    totalMinutes: 100,
    cuisine: "American",
    recipeCategory: "Dessert",
    keywords: "gluten free fruitcake",
    summary:
      "A lighter loaf fruitcake, not a dense boiled British one. Dried fruit, pecans, orange, and a gluten-free butter batter. No beer, and no malt.",
    glutenHides: [
      "Traditional fruitcake is a wheat batter. Some old recipes soak the fruit in beer or stout, which is barley.",
      "Candied fruit and some dried fruit are dusted with wheat starch so the pieces do not stick. The ingredient line will say wheat if that is the case. Shiny, sticky fruit with a clear ingredient list is the one to buy.",
      "A bakery fruitcake is wheat unless it is labeled otherwise.",
    ],
    swaps: [
      { instead: "All-purpose flour", use: `1 1/2 cups of a ${BLEND}.`, term: "Wheat" },
      { instead: "Beer or stout", use: "Orange juice. Distilled rum is optional, and only if you already drink it.", term: "Malt" },
      {
        instead: "Oats added for texture",
        use: "Certified gluten-free oats only. This loaf does not need them. Regular oats are often grown and milled with wheat.",
        term: "Oats",
      },
    ],
    flourBlend: true,
    ingredients: [
      { quantity: "1 1/2 cups", name: "1-to-1 gluten-free flour blend" },
      { quantity: "1 tsp", name: "baking powder labeled gluten-free" },
      { quantity: "1/2 tsp", name: "salt" },
      { quantity: "1 tsp", name: "ground cinnamon" },
      { quantity: "1/2 tsp", name: "ground nutmeg" },
      { quantity: "1/2 cup", name: "unsalted butter, softened" },
      { quantity: "3/4 cup", name: "packed brown sugar" },
      { quantity: "2", name: "large eggs" },
      { quantity: "1/4 cup", name: "orange juice" },
      { quantity: "1 tsp", name: "vanilla extract" },
      { quantity: "1 tsp", name: "orange zest" },
      { quantity: "1 1/2 cups", name: "mixed dried fruit you have read (raisins, cranberries, chopped dates)" },
      { quantity: "1/2 cup", name: "chopped pecans" },
    ],
    steps: [
      "Heat the oven to 325°F. Line a 8 1/2-by-4 1/2-inch loaf pan with parchment.",
      "Whisk the flour blend, baking powder, salt, cinnamon, and nutmeg. Toss the dried fruit and pecans with 1 tablespoon of that mix so the fruit does not sink in one layer.",
      "Beat the butter and brown sugar. Beat in the eggs, orange juice, vanilla, and zest. Stir in the remaining flour, then the fruit and nuts. The batter is thick.",
      "Spread it in the pan. Bake 70 to 80 minutes, until a toothpick in the center comes out clean. Tent with foil if the top is dark before the center is done.",
      "Cool 15 minutes in the pan, then lift out. Optional: brush the warm loaf with 1 tablespoon of rum or orange juice.",
    ],
    crossContact: [
      "Buy dried fruit with an ingredient list, not from a bulk bin under a wheat bakery.",
      "If you add oats, they have to be certified gluten-free. Oats themselves do not contain gluten, and they are often contaminated with wheat.",
      "Cool the loaf on a rack that is not also holding wheat rolls.",
    ],
    terms: ["Wheat", "Xanthan gum", "Malt", "Oats"],
  },
  {
    slug: "shortbread",
    name: "Shortbread",
    h1: "Gluten-free shortbread",
    seoTitle: "Gluten-Free Shortbread Cookies | Sift",
    description:
      "Buttery gluten-free shortbread with a 1-to-1 flour blend and certified gluten-free oat flour, slow-baked until pale gold.",
    emoji: "🧈",
    category: "dessert",
    yieldLabel: "16 wedges",
    prepMinutes: 15,
    cookMinutes: 35,
    totalMinutes: 50,
    cuisine: "British",
    recipeCategory: "Dessert",
    keywords: "gluten free shortbread",
    summary:
      "Shortbread is butter, sugar, and flour, which is why a gluten-free blend works. A little certified oat flour keeps it tender. There is no egg and no leavening to hide behind.",
    glutenHides: [
      "Classic shortbread is wheat flour. So are shortbread tins from the grocery store, unless the tin says gluten-free.",
      "Oat flour is only a fit here when the oats are certified gluten-free. Ordinary oat flour is a common place wheat shows up.",
      "Some holiday shortbread is dipped in chocolate that contains barley malt.",
    ],
    swaps: [
      { instead: "Wheat flour", use: "1 1/2 cups of a 1-to-1 gluten-free blend.", term: "Wheat" },
      { instead: "The remaining flour", use: "1/2 cup certified gluten-free oat flour. Do not use regular oats.", term: "Oats" },
      {
        instead: "A blend with no gum",
        use: "1/2 teaspoon xanthan gum. Leave it out when the blend already has gum.",
        term: "Xanthan gum",
      },
    ],
    flourBlend: true,
    ingredients: [
      { quantity: "1 1/2 cups", name: "1-to-1 gluten-free flour blend" },
      { quantity: "1/2 cup", name: "certified gluten-free oat flour" },
      { quantity: "1/2 cup", name: "sugar" },
      { quantity: "1/4 tsp", name: "salt" },
      { quantity: "1 cup", name: "cold unsalted butter, cubed" },
      { quantity: "1 tsp", name: "vanilla extract" },
    ],
    steps: [
      "Heat the oven to 325°F. Line an 8-inch round or square pan with parchment.",
      "Stir both flours, the sugar, and the salt. Cut in the butter and vanilla until a dough holds together. It should look like damp sand that clumps in your hand.",
      "Press firmly and evenly into the pan. Prick with a fork and score 16 wedges.",
      "Bake 32 to 38 minutes, until the edges are pale gold and the center is set. Shortbread should not brown deeply.",
      "Cool 10 minutes, then cut along the scores. Cool completely in the pan. It crisps as it cools.",
    ],
    crossContact: [
      "Grind your own oat flour only from oats that are certified gluten-free, in a blender you have washed.",
      "A wooden shortbread mold carved for wheat dough holds flour in the pattern. Press this dough into a metal pan instead.",
    ],
    terms: ["Wheat", "Oats", "Xanthan gum"],
  },
  {
    slug: "apple-pie",
    name: "Apple pie",
    h1: "Gluten-free apple pie",
    seoTitle: "Gluten-Free Apple Pie Recipe | Sift",
    description:
      "Gluten-free apple pie with a press-in crust, cornstarch-thickened fruit, and no graham cracker crumbs.",
    emoji: "🍎",
    category: "dessert",
    yieldLabel: "8 servings",
    prepMinutes: 35,
    cookMinutes: 60,
    totalMinutes: 95,
    cuisine: "American",
    recipeCategory: "Dessert",
    keywords: "gluten free apple pie",
    summary:
      "Apples do not contain gluten. The crust does, in the usual recipe, and so does a filling thickened with wheat flour. Cornstarch thickens the juice without it.",
    glutenHides: [
      "The top and bottom crusts are wheat. A crumb topping made from flour is wheat too.",
      "Some family cards toss the apples with a spoon of flour. That spoon is the gluten in an otherwise plain filling.",
      "Canned apple-pie filling can be thickened with wheat. Fresh apples avoid that question.",
    ],
    swaps: [
      { instead: "Wheat crust", use: "A double batch of the press-in gluten-free crust, used as a bottom and a crumbly top.", term: "Wheat" },
      { instead: "Flour tossed with the apples", use: "2 tablespoons cornstarch.", term: "Cornstarch" },
      { instead: "Graham crumbs on top", use: "The extra gluten-free crust, crumbled.", term: "Graham crackers" },
    ],
    flourBlend: true,
    ingredients: [
      { quantity: "2 1/2 cups", name: "1-to-1 gluten-free flour blend" },
      { quantity: "2 tbsp", name: "sugar" },
      { quantity: "1 tsp", name: "salt" },
      { quantity: "1 cup", name: "cold unsalted butter, cubed" },
      { quantity: "4 to 6 tbsp", name: "ice water" },
      { quantity: "6 medium", name: "apples (about 2 1/2 lb), a mix of tart and sweet, peeled and sliced" },
      { quantity: "3/4 cup", name: "sugar" },
      { quantity: "2 tbsp", name: "cornstarch" },
      { quantity: "1 tsp", name: "ground cinnamon" },
      { quantity: "1/4 tsp", name: "ground nutmeg" },
      { quantity: "1 tbsp", name: "lemon juice" },
      { quantity: "1 tbsp", name: "cold unsalted butter, dotted on the filling" },
    ],
    steps: [
      "Heat the oven to 425°F. Cut the butter into the flour blend, 2 tablespoons sugar, and salt. Add ice water until the dough holds. Press two thirds into a 9-inch pie plate. Leave the rest in the bowl for the top.",
      "Toss the apples with 3/4 cup sugar, cornstarch, cinnamon, nutmeg, and lemon juice. Fill the crust. Dot with 1 tablespoon butter.",
      "Crumble the remaining dough over the apples. It will not roll like wheat pastry, and a crumble top browns more evenly.",
      "Bake 20 minutes at 425°F. Lower to 375°F and bake 35 to 45 minutes more, until the apples are tender and the juices bubble at the edge. Tent if the top darkens.",
      "Cool at least 2 hours before slicing so the cornstarch can set.",
    ],
    crossContact: [
      "Peel apples on a clean board. A board used for breading holds wheat in the knife cuts.",
      "Cinnamon is a single spice and is usually fine. A pumpkin-pie or apple-pie spice packet still deserves a look.",
    ],
    terms: ["Wheat", "Xanthan gum", "Cornstarch", "Graham crackers"],
  },
  {
    slug: "peppermint-bark",
    name: "Peppermint bark",
    h1: "Gluten-free peppermint bark",
    seoTitle: "Gluten-Free Peppermint Bark Recipe | Sift",
    description:
      "Two-layer peppermint bark from chocolate with no barley malt and candy canes you have read. Sets in the fridge.",
    emoji: "🍬",
    category: "dessert",
    yieldLabel: "about 12 pieces",
    prepMinutes: 20,
    cookMinutes: 0,
    totalMinutes: 80,
    cuisine: "American",
    recipeCategory: "Dessert",
    keywords: "gluten free peppermint bark",
    summary:
      "Peppermint bark is melted chocolate and crushed candy canes. It does not need flour. The gluten, when it is there, is barley malt in the chocolate or wheat starch in a candy cane.",
    glutenHides: [
      "Semisweet and white chocolate sometimes include malt or malt extract. It is an ingredient, not a trace you have to guess at. It is printed on the label.",
      "Most candy canes are sugar, corn syrup, and peppermint oil. Some list wheat starch. Read the cane, not the bowl of leftovers.",
      "Peppermint extract is distilled and is usually fine. A cookie-flavored extract is a different bottle.",
    ],
    swaps: [
      { instead: "Any chocolate bar", use: "Dark, semisweet, and white chocolate with no wheat, barley, rye, or malt on the label.", term: "Malt" },
      { instead: "Candy canes from a mixed dish", use: "A package whose ingredient list you have read." },
    ],
    flourBlend: false,
    ingredients: [
      { quantity: "8 oz", name: "semisweet or dark chocolate with no malt on the label, chopped" },
      { quantity: "6 oz", name: "white chocolate with no malt on the label, chopped" },
      { quantity: "1/2 tsp", name: "peppermint extract" },
      { quantity: "1/3 cup", name: "crushed candy canes, from a package you have read" },
    ],
    steps: [
      "Line a small sheet pan with parchment.",
      "Melt the dark chocolate over barely simmering water, or in short microwave bursts, stirring until smooth. Spread it about 1/4 inch thick. Chill until set, about 20 minutes.",
      "Melt the white chocolate the same way. Stir in the peppermint extract. Spread it over the dark layer. Scatter the candy canes and press them lightly.",
      "Chill until firm, about 30 minutes. Break into pieces. Keep it cool so the layers stay distinct.",
    ],
    crossContact: [
      "Melt chocolate in a bowl that did not just hold cookie dough.",
      "Crush the canes in a clean bag, not on a board dusted with flour.",
    ],
    terms: ["Malt"],
  },
  {
    slug: "stuffing",
    name: "Stuffing",
    h1: "Gluten-free stuffing (dressing)",
    seoTitle: "Gluten-Free Stuffing (Dressing) | Sift",
    description:
      "Gluten-free stuffing baked in its own dish, with gluten-free bread and broth, so wheat crumbs stay out of the turkey.",
    emoji: "🍞",
    category: "dinner",
    yieldLabel: "8 servings",
    prepMinutes: 25,
    cookMinutes: 50,
    totalMinutes: 75,
    cuisine: "American",
    recipeCategory: "Side dish",
    keywords: "gluten free stuffing, gluten free dressing",
    summary:
      "Stuffing, or dressing if it is baked beside the bird, is dried bread, onion, celery, herbs, and broth. Use gluten-free bread and broth you have read, and bake it in a dish, not in the turkey.",
    glutenHides: [
      "The bread is wheat. So are croutons sold for stuffing, and the seasoning packet in a stuffing box.",
      "Sausage is optional and is not automatically gluten-free. Some links use breadcrumbs or soy sauce. The package has to say.",
      "Broth and bouillon often contain wheat or barley. A carton with a gluten-free claim is the one for this pan.",
      "Poultry seasoning is a blend. Single jars of sage and thyme are the easier read.",
    ],
    swaps: [
      { instead: "Wheat bread or a stuffing mix", use: "10 cups of cubed gluten-free bread, dried until stale.", term: "Wheat" },
      { instead: "Any broth", use: "Chicken or vegetable broth labeled gluten-free.", term: "Broth / bouillon" },
      { instead: "A bouillon cube you have not read", use: "The same checked broth, or a cube labeled gluten-free.", term: "Bouillon cubes" },
      { instead: "A seasoning packet", use: "Sage, thyme, salt, and pepper, measured from jars you trust.", term: "Seasoning blends" },
      { instead: "Breadcrumbs in the sausage", use: "Sausage labeled gluten-free, or skip the meat.", term: "Panko" },
    ],
    flourBlend: false,
    ingredients: [
      { quantity: "10 cups", name: "cubed gluten-free bread, dried overnight or baked at 300°F for 15 minutes" },
      { quantity: "4 tbsp", name: "unsalted butter" },
      { quantity: "1 cup", name: "diced onion" },
      { quantity: "1 cup", name: "diced celery" },
      { quantity: "2 to 2 1/2 cups", name: "gluten-free chicken or vegetable broth" },
      { quantity: "2", name: "large eggs" },
      { quantity: "1 tbsp", name: "chopped fresh sage, or 1 tsp dried sage you have checked" },
      { quantity: "1 tsp", name: "dried thyme" },
      { quantity: "1 tsp", name: "salt" },
      { quantity: "1/2 tsp", name: "black pepper" },
      { quantity: "1/4 cup", name: "chopped parsley" },
    ],
    steps: [
      "Heat the oven to 350°F. Butter a 9-by-13-inch baking dish.",
      "Cook the onion and celery in the butter over medium heat until soft, about 8 minutes.",
      "Toss the vegetables with the bread, herbs, salt, pepper, and parsley. Whisk the eggs with 2 cups of broth and pour that over the bread. Add the rest of the broth a splash at a time until the cubes are moist and not soggy.",
      "Spread in the dish. Cover and bake 30 minutes. Uncover and bake 15 to 20 minutes more, until the top is browned and the center is 165°F.",
      "Bake it in the dish. Do not pack it into the turkey. Wheat crumbs are not the only reason: a separate pan also cooks more evenly, and the bird stays easier to check.",
    ],
    crossContact: [
      "Dry the bread on a clean sheet. A sheet that held wheat garlic bread will season this one too.",
      "If the rest of the meal has wheat rolls, give this pan its own spoon.",
      "A shared turkey, stuffed by someone else with wheat bread, is not a gluten-free turkey. The cavity juices run into the meat.",
    ],
    terms: ["Wheat", "Broth / bouillon", "Bouillon cubes", "Seasoning blends", "Panko"],
  },
  {
    slug: "gravy",
    name: "Gravy",
    h1: "Gluten-free gravy",
    seoTitle: "Gluten-Free Gravy Recipe | Sift",
    description:
      "Gluten-free turkey gravy thickened with cornstarch or a gluten-free flour roux, using broth you have already checked.",
    emoji: "🥘",
    category: "dinner",
    yieldLabel: "about 2 cups",
    prepMinutes: 5,
    cookMinutes: 15,
    totalMinutes: 20,
    cuisine: "American",
    recipeCategory: "Sauce",
    keywords: "gluten free gravy",
    summary:
      "Gravy is meat drippings, broth, and a thickener. Wheat flour is the usual thickener. Cornstarch makes a smoother gluten-free gravy. A gluten-free flour roux works too, if you cook the raw taste out of it.",
    glutenHides: [
      "A classic roux is wheat flour and fat. So is the packet that comes with many turkeys.",
      "Drippings from a self-basting bird, or from a turkey that was stuffed with wheat bread, already contain gluten. Start from a plain bird.",
      "Broth you add to stretch the drippings has to be gluten-free. Bouillon is a frequent miss.",
    ],
    swaps: [
      { instead: "Wheat-flour roux", use: "2 tablespoons cornstarch whisked into cold broth. Or 3 tablespoons gluten-free flour cooked in 3 tablespoons butter for 2 minutes.", term: "Roux" },
      { instead: "The gravy packet", use: "The drippings and the method below.", term: "Gravy" },
      { instead: "Untested broth", use: "Broth labeled gluten-free.", term: "Broth / bouillon" },
      { instead: "A bouillon cube", use: "A cube labeled gluten-free, or more of the checked broth.", term: "Bouillon cubes" },
    ],
    flourBlend: false,
    ingredients: [
      { quantity: "2 cups", name: "defatted turkey drippings plus gluten-free broth" },
      { quantity: "2 tbsp", name: "cornstarch" },
      { quantity: "1/4 cup", name: "cold gluten-free broth" },
      { quantity: "", name: "salt and black pepper" },
    ],
    steps: [
      "Pour the drippings into a measuring cup and let the fat rise. Spoon off most of the fat. Add gluten-free broth to make 2 cups. Pour that into a saucepan and bring it to a simmer.",
      "Whisk the cornstarch with 1/4 cup cold broth until smooth. Whisk it into the simmering liquid.",
      "Simmer 1 to 2 minutes, until the gravy looks glossy and coats a spoon. Season with salt and pepper.",
      "If you prefer a roux: cook 3 tablespoons butter and 3 tablespoons of a 1-to-1 gluten-free flour blend for 2 minutes, then whisk in the 2 cups of liquid and simmer 3 to 5 minutes. It will be a little grainier than the cornstarch version.",
    ],
    crossContact: [
      "Do not pour in drippings from a pan that held wheat stuffing or a wheat dredge.",
      "A gravy boat that went to the kids' table and came back with a wheat-roll spoon is done for the night. Ladle from the pot.",
    ],
    terms: ["Wheat", "Cornstarch", "Roux", "Gravy", "Broth / bouillon", "Bouillon cubes"],
  },
  {
    slug: "green-bean-casserole",
    name: "Green bean casserole",
    h1: "Gluten-free green bean casserole",
    seoTitle: "Gluten-Free Green Bean Casserole | Sift",
    description:
      "Green bean casserole with a from-scratch mushroom sauce and fried onions that are not made with wheat flour.",
    emoji: "🥗",
    category: "dinner",
    yieldLabel: "6 servings",
    prepMinutes: 25,
    cookMinutes: 25,
    totalMinutes: 50,
    cuisine: "American",
    recipeCategory: "Side dish",
    keywords: "gluten free green bean casserole",
    summary:
      "The beans are not the problem. The canned cream-of-mushroom soup and the canned fried onions usually are. Both are thickened or coated with wheat flour. This version makes the sauce and the onions.",
    glutenHides: [
      "The familiar canned mushroom soup in this casserole is thickened with wheat flour.",
      "The familiar canned fried onions are coated in wheat flour. A gluten-free claim on the can is the exception, not the rule.",
      "A creamy soup from a different brand is not automatically different. Read it, or use the sauce below.",
    ],
    swaps: [
      { instead: "Canned cream-of-mushroom soup", use: "Mushrooms, butter, gluten-free broth, and milk, thickened with cornstarch.", term: "Wheat" },
      { instead: "A wheat-flour roux in the sauce", use: "1 tablespoon cornstarch, or 2 tablespoons of a gluten-free blend cooked for a minute.", term: "Roux" },
      { instead: "Canned fried onions", use: "Onion slices tossed in white rice flour and fried in fresh oil.", term: "Rice" },
      { instead: "Untested broth", use: "Broth labeled gluten-free.", term: "Broth / bouillon" },
    ],
    flourBlend: false,
    ingredients: [
      { quantity: "1 lb", name: "green beans, trimmed and halved" },
      { quantity: "8 oz", name: "mushrooms, sliced" },
      { quantity: "2 tbsp", name: "unsalted butter" },
      { quantity: "1 tbsp", name: "cornstarch" },
      { quantity: "1 cup", name: "gluten-free broth" },
      { quantity: "3/4 cup", name: "milk" },
      { quantity: "1/2 tsp", name: "salt" },
      { quantity: "", name: "black pepper and a pinch of dried thyme" },
      { quantity: "1", name: "onion, thinly sliced" },
      { quantity: "2 tbsp", name: "white rice flour" },
      { quantity: "", name: "oil, for frying" },
    ],
    steps: [
      "Heat the oven to 375°F. Boil or steam the beans until tender-crisp, about 4 minutes. Drain.",
      "Cook the mushrooms in the butter until they release their liquid and it cooks off. Whisk the cornstarch into the cold broth, then whisk that and the milk into the pan. Simmer until the sauce thickens, about 2 minutes. Season with salt, pepper, and thyme.",
      "Fold in the beans. Spread in a baking dish.",
      "Toss the onion with the rice flour and a pinch of salt. Fry in 1/2 inch of fresh oil (not oil that has fried wheat) until deep gold. Drain on a paper towel.",
      "Bake the beans 15 minutes. Scatter the onions on top and bake 5 to 10 minutes more.",
    ],
    crossContact: [
      "Fry the onions in oil you poured for this, not in the fryer oil from a batch of wheat appetizers.",
      "Rice flour is gluten-free. A nearby bag of wheat flour, scooped with the same cup, undoes that.",
    ],
    terms: ["Wheat", "Cornstarch", "Roux", "Rice", "Broth / bouillon"],
  },
  {
    slug: "dinner-rolls",
    name: "Dinner rolls",
    h1: "Gluten-free dinner rolls",
    seoTitle: "Gluten-Free Dinner Rolls | Sift",
    description:
      "Soft gluten-free dinner rolls mixed as a batter, risen once, and baked in a muffin pan for the holiday table.",
    emoji: "🍞",
    category: "dinner",
    yieldLabel: "12 rolls",
    prepMinutes: 20,
    cookMinutes: 20,
    totalMinutes: 80,
    cuisine: "American",
    recipeCategory: "Side dish",
    keywords: "gluten free dinner rolls",
    summary:
      "These are soft dinner rolls, not a chewy wheat pull-apart. The dough is a thick batter. A 1-to-1 blend that already contains xanthan supplies the gum wheat gluten would have provided.",
    glutenHides: [
      "Dinner rolls are wheat flour, yeast, milk, and butter. The flour is the gluten.",
      "Some rapid-rise yeast packets mixed with flour and ascorbic acid are a dough enhancer, not plain yeast. Use yeast that lists yeast.",
      "A buttered roll basket lined with a wheat-roll napkin shares crumbs with everything in it.",
    ],
    swaps: [
      { instead: "Bread flour", use: "3 cups of a 1-to-1 gluten-free blend, scooped as a batter, not kneaded.", term: "Wheat" },
      { instead: "Gluten for structure", use: "The xanthan or guar already in the blend.", term: "Xanthan gum" },
      { instead: "A dough-enhancer packet", use: "Plain instant yeast.", term: "Yeast (baker's/nutritional)" },
    ],
    flourBlend: true,
    ingredients: [
      { quantity: "3 cups", name: "1-to-1 gluten-free flour blend" },
      { quantity: "2 1/4 tsp", name: "instant yeast" },
      { quantity: "2 tbsp", name: "sugar" },
      { quantity: "1 1/4 tsp", name: "salt" },
      { quantity: "1 cup", name: "warm milk (105 to 110°F)" },
      { quantity: "1", name: "large egg" },
      { quantity: "3 tbsp", name: "butter, melted" },
      { quantity: "1 tsp", name: "apple cider vinegar" },
    ],
    steps: [
      "Whisk the flour blend, yeast, sugar, and salt. Stir in the milk, egg, butter, and vinegar until smooth. The batter should be thick and sticky, like a heavy muffin batter. That is what this blend does. It will not become a dough you knead.",
      "Grease a 12-cup muffin pan. Spoon the batter in, filling each cup about two thirds.",
      "Cover and let it rise in a warm spot for 40 to 50 minutes, until the batter is puffy. It will not double the way wheat dough does.",
      "Heat the oven to 375°F. Bake 18 to 22 minutes, until the tops are golden and the center of a roll is set.",
      "Brush with a little butter. Cool 10 minutes before you turn them out.",
    ],
    crossContact: [
      "The vinegar is there to help the batter. Apple cider vinegar and distilled vinegar are fine. Malt vinegar is barley. Do not grab that bottle.",
      "Rise the pan away from a counter where someone is flouring wheat rolls.",
      "Put these in their own basket.",
    ],
    terms: ["Wheat", "Xanthan gum", "Yeast (baker's/nutritional)", "Vinegar (white/apple cider/balsamic)"],
  },
  {
    slug: "beef-wellington",
    name: "Beef Wellington",
    h1: "Gluten-free beef Wellington",
    seoTitle: "Gluten-Free Beef Wellington | Sift",
    description:
      "Beef Wellington wrapped in gluten-free puff pastry, with mushrooms cooked dry and seasoned with gluten-free tamari.",
    emoji: "🥩",
    category: "dinner",
    yieldLabel: "6 servings",
    prepMinutes: 40,
    cookMinutes: 35,
    totalMinutes: 90,
    cuisine: "British",
    recipeCategory: "Main course",
    keywords: "gluten free beef wellington",
    summary:
      "Beef Wellington is a seared tenderloin, a dry mushroom layer, and pastry. The beef is not the gluten. The puff pastry is, and so is the soy sauce some cooks splash into the mushrooms.",
    glutenHides: [
      "Classic puff pastry is wheat. A grocery-store sheet is wheat unless it is labeled gluten-free.",
      "Soy sauce in the duxelles is brewed with wheat. Gluten-free tamari is the swap.",
      "Some pâté and some mustard blends add flour. This version uses Dijon you have read, and no pâté.",
      "Prosciutto is pork and salt when the ingredient list is that short. A flavored or injected product can be different.",
    ],
    swaps: [
      {
        instead: "Wheat puff pastry",
        use: "Puff pastry labeled gluten-free. If you cannot find it, roll gluten-free pie dough thin between parchment. It eats more like a pie crust than a shatteringly flaky puff, and it is the more reliable wrap.",
        term: "Wheat",
      },
      { instead: "Soy sauce", use: "1 teaspoon gluten-free tamari.", term: "Soy sauce" },
      { instead: "A wheat-brewed tamari", use: "Tamari labeled gluten-free.", term: "Tamari" },
    ],
    flourBlend: false,
    ingredients: [
      { quantity: "2 lb", name: "center-cut beef tenderloin" },
      { quantity: "", name: "salt and black pepper" },
      { quantity: "1 tbsp", name: "Dijon mustard labeled gluten-free" },
      { quantity: "1 tbsp", name: "butter or oil" },
      { quantity: "12 oz", name: "mushrooms, finely chopped" },
      { quantity: "1 tsp", name: "gluten-free tamari" },
      { quantity: "1 tsp", name: "fresh thyme" },
      { quantity: "4 oz", name: "thinly sliced prosciutto with a short ingredient list" },
      { quantity: "14 oz", name: "gluten-free puff pastry, thawed, or gluten-free pie dough for one double crust" },
      { quantity: "1", name: "egg, beaten, for the wash" },
    ],
    steps: [
      "Heat the oven to 400°F. Pat the beef dry, salt and pepper it, and sear it in the butter or oil until browned, about 2 minutes a side. Brush with the mustard and chill while you make the mushrooms.",
      "Cook the mushrooms, tamari, and thyme in the same pan until the pan is dry. A wet mushroom layer steams the pastry from the inside. Cool the mushrooms.",
      "On the pastry, lay the prosciutto, then the mushrooms. Set the beef on top and wrap the pastry around it. Seal the seam and the ends. Put the seam underneath on a parchment-lined sheet. Chill 20 minutes if the pastry feels soft.",
      "Brush with egg. Bake until the pastry is deep gold and a thermometer in the center of the beef reads 120°F for medium-rare after the rest, about 25 to 35 minutes. The USDA recommends 145°F for whole cuts of beef. Pull it later if that is the temperature you want.",
      "Rest 10 minutes before slicing. Gluten-free puff browns and flakes less than wheat puff. A hot oven and a dry filling are what make the wrap work.",
    ],
    crossContact: [
      "Sear the beef in a clean pan, not one that just held a wheat dredge.",
      "Roll or unfold the pastry on parchment, not on a floured wheat board.",
    ],
    terms: ["Wheat", "Soy sauce", "Tamari"],
  },
  {
    slug: "yorkshire-pudding",
    name: "Yorkshire pudding",
    h1: "Gluten-free Yorkshire pudding",
    seoTitle: "Gluten-Free Yorkshire Pudding | Sift",
    description:
      "Gluten-free Yorkshire puddings from eggs, milk, and a 1-to-1 flour blend, baked in hot beef drippings.",
    emoji: "🍮",
    category: "dinner",
    yieldLabel: "12 puddings",
    prepMinutes: 15,
    cookMinutes: 18,
    totalMinutes: 40,
    cuisine: "British",
    recipeCategory: "Side dish",
    keywords: "gluten free yorkshire pudding",
    summary:
      "Yorkshire pudding is a popover: eggs, milk, flour, and hot fat. A 1-to-1 blend stands in for the wheat. The puddings rise from steam, so they are a bit shorter and more tender than the wheat ones, and they still belong next to the beef.",
    glutenHides: [
      "The only gluten in a classic Yorkshire is the wheat flour.",
      "Beef drippings are a fit when the roast was not dredged in flour and was not sitting in wheat stuffing.",
      "A packaged Yorkshire mix is wheat flour plus salt.",
    ],
    swaps: [
      { instead: "Plain flour", use: "The same volume of a 1-to-1 gluten-free blend.", term: "Wheat" },
      { instead: "A blend with no gum", use: "1/2 teaspoon xanthan gum in this batch.", term: "Xanthan gum" },
    ],
    flourBlend: true,
    ingredients: [
      { quantity: "3", name: "large eggs" },
      { quantity: "3/4 cup", name: "milk" },
      { quantity: "3/4 cup", name: "1-to-1 gluten-free flour blend" },
      { quantity: "1/2 tsp", name: "salt" },
      { quantity: "3 tbsp", name: "beef drippings or a high-heat oil" },
    ],
    steps: [
      "Whisk the eggs, milk, flour blend, and salt until smooth. Rest the batter 20 minutes. It should be pourable, like heavy cream.",
      "Heat the oven to 450°F with a 12-cup muffin tin inside. When the oven is hot, add about 3/4 teaspoon of drippings to each cup and return the tin until the fat is shimmering, about 5 minutes.",
      "Pour the batter into the cups, filling them about one third. Bake 15 to 18 minutes, until puffed and deep gold. Do not open the door early. They collapse when the steam escapes.",
      "Serve immediately. They hold a few minutes and then settle, which is what popovers do.",
    ],
    crossContact: [
      "Drippings from a roast that was floured, or from a pan that caught wheat stuffing, are not gluten-free fat. Use oil if you are not sure of the drippings.",
      "Whisk in a clean bowl. A bowl with a wheat pancake batter film is enough.",
    ],
    terms: ["Wheat", "Xanthan gum"],
  },
  {
    slug: "roast-turkey",
    name: "Roast turkey",
    h1: "Gluten-free roast turkey",
    seoTitle: "Gluten-Free Roast Turkey | Sift",
    description:
      "A plain Christmas turkey, with the gluten checks for basting solutions, seasoning packets, stuffing, and the cavity.",
    emoji: "🦃",
    category: "dinner",
    yieldLabel: "10 servings",
    prepMinutes: 20,
    cookMinutes: 210,
    totalMinutes: 240,
    cuisine: "American",
    recipeCategory: "Main course",
    keywords: "gluten free roast turkey, gluten free christmas turkey",
    summary:
      "A plain turkey is meat. Gluten gets into the holiday bird through a basting solution, a seasoning packet, a gravy packet, or wheat stuffing in the cavity. Buy a plain bird, season it yourself, and bake the stuffing in a dish.",
    glutenHides: [
      "Turkeys labeled basted, self-basting, enhanced, or with solution are injected with broth and starch. Sometimes that solution contains wheat. The ingredient list is on the label. A plain turkey does not have that list because nothing was added.",
      "The gravy packet and the seasoning packet in the cavity are separate products. Many are wheat flour.",
      "Wheat stuffing packed into the bird flavors the meat with whatever is in the stuffing, including the bread.",
    ],
    swaps: [
      { instead: "A seasoning packet", use: "Salt, pepper, and herbs you measure yourself.", term: "Seasoning blends" },
      { instead: "The gravy packet", use: "The gluten-free gravy on this site, from the drippings.", term: "Gravy" },
      { instead: "Broth in a basting solution", use: "A plain bird, or a solution whose ingredients you have read.", term: "Broth / bouillon" },
      { instead: "Wheat stuffing in the cavity", use: "Onion, lemon, and herbs only. Bake the stuffing in a dish.", term: "Wheat" },
    ],
    flourBlend: false,
    ingredients: [
      { quantity: "1", name: "plain turkey, 12 to 14 lb, not labeled basted or with solution unless you have read that solution" },
      { quantity: "2 tbsp", name: "kosher salt" },
      { quantity: "", name: "black pepper" },
      { quantity: "1", name: "onion, quartered" },
      { quantity: "1", name: "lemon, halved" },
      { quantity: "a few sprigs", name: "thyme and sage" },
      { quantity: "4 tbsp", name: "unsalted butter, softened" },
    ],
    steps: [
      "If you have the time, pat the turkey dry, salt it under and over the skin, and leave it uncovered in the fridge overnight. If you do not, salt it just before it goes in the oven.",
      "Heat the oven to 325°F. Set the turkey on a rack in a roasting pan. Pepper it. Rub the butter over the skin. Put the onion, lemon, and herbs in the cavity. Do not add bread.",
      "Roast until a thermometer in the thickest part of the thigh, not touching bone, reads 165°F. For a 12 to 14 lb bird, plan on about 3 to 3 3/4 hours. Start checking early. The thermometer is the recipe. The clock is a guess.",
      "Rest 30 minutes before carving. Use that time for the gravy, with drippings from this pan only.",
    ],
    crossContact: [
      "Take the gravy packet out of the cavity and do not open it over the bird.",
      "Carve on a board that has not held bread. Give the gluten-free slices their own platter.",
      "A shared baster that also basted a wheat-stuffed turkey is a problem. Use a clean spoon.",
    ],
    terms: ["Wheat", "Seasoning blends", "Broth / bouillon", "Gravy"],
  },
  {
    slug: "cinnamon-rolls",
    name: "Cinnamon rolls",
    h1: "Gluten-free cinnamon rolls",
    seoTitle: "Gluten-Free Cinnamon Rolls | Sift",
    description:
      "Gluten-free cinnamon rolls from a soft yeast batter, rolled with brown sugar and cinnamon and finished with a simple icing.",
    emoji: "🧁",
    category: "breakfast",
    yieldLabel: "8 rolls",
    prepMinutes: 30,
    cookMinutes: 25,
    totalMinutes: 120,
    cuisine: "American",
    recipeCategory: "Breakfast",
    keywords: "gluten free cinnamon rolls",
    summary:
      "Christmas-morning cinnamon rolls, mixed as a sticky batter rather than a kneaded wheat dough. They rise once, roll up in brown sugar, and take a thin icing.",
    glutenHides: [
      "Cinnamon-roll dough is wheat flour. A tube of refrigerated rolls is wheat. A bakery roll is wheat unless that bakery says otherwise.",
      "The cinnamon is rarely the issue. A cinnamon-sugar packet from a kit can still contain flour.",
      "Powdered sugar for the icing is usually milled with cornstarch in the US. If the label does not say, pick a bag marked gluten-free.",
    ],
    swaps: [
      { instead: "Wheat flour", use: "2 3/4 cups of a 1-to-1 gluten-free blend.", term: "Wheat" },
      { instead: "Kneading for structure", use: "The xanthan already in the blend, plus parchment to help you roll a sticky batter.", term: "Xanthan gum" },
      { instead: "A flour-added yeast packet", use: "Plain instant yeast.", term: "Yeast (baker's/nutritional)" },
    ],
    flourBlend: true,
    ingredients: [
      { quantity: "2 3/4 cups", name: "1-to-1 gluten-free flour blend" },
      { quantity: "2 1/4 tsp", name: "instant yeast" },
      { quantity: "3 tbsp", name: "sugar" },
      { quantity: "1 tsp", name: "salt" },
      { quantity: "3/4 cup", name: "warm milk (105 to 110°F)" },
      { quantity: "1", name: "large egg" },
      { quantity: "3 tbsp", name: "unsalted butter, softened" },
      { quantity: "1 tsp", name: "apple cider vinegar" },
      { quantity: "3 tbsp", name: "unsalted butter, softened, for the filling" },
      { quantity: "1/3 cup", name: "packed brown sugar" },
      { quantity: "1 1/2 tbsp", name: "ground cinnamon" },
      { quantity: "3/4 cup", name: "powdered sugar" },
      { quantity: "1 to 2 tbsp", name: "milk" },
      { quantity: "1/2 tsp", name: "vanilla extract" },
    ],
    steps: [
      "Stir the flour blend, yeast, sugar, and salt. Mix in the warm milk, egg, 3 tablespoons butter, and vinegar until you have a thick, sticky batter.",
      "On a sheet of oiled parchment, pat or spread the batter into a rectangle about 10 by 14 inches. Oil your fingers. It will not roll like wheat dough, and forcing it makes it tear.",
      "Spread the remaining butter over the batter. Mix the brown sugar and cinnamon and sprinkle that on.",
      "Use the parchment to lift and roll the batter from a long side. Slice into 8 pieces with a wet knife. Set them in a greased 8-inch or 9-inch pan.",
      "Cover and rise 45 to 60 minutes, until puffy. Heat the oven to 350°F. Bake 22 to 28 minutes, until the centers are set and the tops are golden.",
      "Stir the powdered sugar, milk, and vanilla. Spread the icing over the warm rolls.",
    ],
    crossContact: [
      "Rise and bake these before any wheat bread goes on the same rack.",
      "The icing spoon should not have stirred a wheat glaze.",
    ],
    terms: ["Wheat", "Xanthan gum", "Yeast (baker's/nutritional)"],
  },
  {
    slug: "christmas-morning-casserole",
    name: "Morning casserole",
    h1: "Gluten-free Christmas morning casserole",
    seoTitle: "Gluten-Free Christmas Breakfast Bake | Sift",
    description:
      "A make-ahead Christmas breakfast casserole with gluten-free bread, sausage you have checked, eggs, milk, and cheese.",
    emoji: "🍳",
    category: "breakfast",
    yieldLabel: "8 servings",
    prepMinutes: 20,
    cookMinutes: 50,
    totalMinutes: 70,
    cuisine: "American",
    recipeCategory: "Breakfast",
    keywords: "gluten free christmas morning casserole, gluten free breakfast casserole",
    summary:
      "The overnight breakfast casserole is bread, sausage, eggs, and cheese. Use gluten-free bread and sausage with a label you trust. It can be assembled the night before and baked while people open gifts.",
    glutenHides: [
      "The bread, or the croissants in some versions, is wheat.",
      "Breakfast sausage is often just meat and seasoning, and sometimes it contains breadcrumbs or soy sauce. The words gluten-free on that package are what you are looking for.",
      "A seasoning packet stirred into the eggs can contain wheat flour. Salt, pepper, and mustard you have read do not need a packet.",
    ],
    swaps: [
      { instead: "Wheat bread or croissants", use: "6 cups of cubed gluten-free bread.", term: "Wheat" },
      { instead: "Sausage with breadcrumbs", use: "Sausage labeled gluten-free.", term: "Panko" },
      { instead: "A seasoning packet", use: "Salt, pepper, and a teaspoon of mustard you have read.", term: "Seasoning blends" },
    ],
    flourBlend: false,
    ingredients: [
      { quantity: "6 cups", name: "cubed gluten-free bread" },
      { quantity: "1 lb", name: "breakfast sausage labeled gluten-free" },
      { quantity: "8", name: "large eggs" },
      { quantity: "2 cups", name: "milk" },
      { quantity: "1 1/2 cups", name: "shredded cheddar, from a block or a bag labeled gluten-free" },
      { quantity: "1 tsp", name: "salt" },
      { quantity: "1/2 tsp", name: "black pepper" },
      { quantity: "1 tsp", name: "Dijon or yellow mustard you have read" },
    ],
    steps: [
      "Brown the sausage in a clean pan, breaking it up, and drain the fat.",
      "Spread the bread in a greased 9-by-13-inch dish. Add the sausage and the cheese.",
      "Whisk the eggs, milk, salt, pepper, and mustard. Pour over the bread. Press gently so the cubes soak. Cover and refrigerate overnight if you want, or bake it after a 20-minute rest.",
      "Heat the oven to 350°F. Bake 45 to 55 minutes, until the top is set and the center is 165°F.",
      "Rest 10 minutes before serving.",
    ],
    crossContact: [
      "Cube the gluten-free bread on its own board. A board from last night's garlic bread is not neutral.",
      "Shred cheese from a block if you are unsure about the starch in a pre-shredded bag. Many bags use potato or cellulose, and the label is the check.",
    ],
    terms: ["Wheat", "Panko", "Seasoning blends"],
  },
  {
    slug: "eggnog",
    name: "Eggnog",
    h1: "Gluten-free eggnog",
    seoTitle: "Gluten-Free Eggnog Recipe | Sift",
    description:
      "Cooked eggnog heated to 160°F, with nutmeg and optional rum. No bottled mix, and no barley malt.",
    emoji: "🥛",
    category: "breakfast",
    yieldLabel: "6 servings",
    prepMinutes: 10,
    cookMinutes: 15,
    totalMinutes: 25,
    cuisine: "American",
    recipeCategory: "Beverage",
    keywords: "gluten free eggnog",
    summary:
      "Eggnog is eggs, milk, cream, sugar, and nutmeg. Cooked to 160°F, it is a custard you can serve to a crowd. Bottled nogs are a separate product, and some of them use malt or other add-ins.",
    glutenHides: [
      "A homemade nog of dairy, eggs, sugar, and nutmeg does not contain gluten. A bottled nog might, through malt, thickeners, or flavorings. The carton is the only answer for a carton.",
      "Nutmeg from a single jar is a seed. A pumpkin-spice blend is a mix. Use the jar of nutmeg.",
      "If you add alcohol, distilled spirits are the ones people with celiac generally use. A malt beverage is not a spirit. Rum is made from sugar cane.",
    ],
    swaps: [
      { instead: "A bottled nog", use: "This cooked custard.", term: "Malt" },
      { instead: "A malted mix-in", use: "Fresh nutmeg, and rum only if you want it and already drink it." },
    ],
    flourBlend: false,
    ingredients: [
      { quantity: "4", name: "large egg yolks" },
      { quantity: "1/3 cup", name: "sugar" },
      { quantity: "2 cups", name: "whole milk" },
      { quantity: "1 cup", name: "heavy cream" },
      { quantity: "1 tsp", name: "vanilla extract" },
      { quantity: "1/4 tsp", name: "freshly grated nutmeg, plus more to serve" },
      { quantity: "a pinch", name: "salt" },
      { quantity: "1/3 to 1/2 cup", name: "rum, optional, stirred in after cooling" },
    ],
    steps: [
      "Whisk the yolks and sugar in a bowl until combined.",
      "Heat the milk and cream in a saucepan until steaming, not boiling.",
      "Ladle about a cup of the hot milk into the yolks while whisking, then pour the yolks back into the pan. Cook over medium-low heat, stirring, until the custard reaches 160°F and coats a spoon. Do not boil it, or the eggs will curdle.",
      "Take it off the heat. Stir in the vanilla, nutmeg, and salt. Cool, then chill. Stir in the rum after it is cold, if you are using it.",
      "It thickens in the fridge. Grate a little more nutmeg on each cup.",
    ],
    crossContact: [
      "160°F is the temperature that cooks the egg. A raw-egg nog is a different recipe and a different risk. This page uses the cooked one.",
      "Grate nutmeg onto the cup at the table only if the grater has not also zested something breaded.",
    ],
    terms: ["Malt"],
  },
  {
    slug: "hot-chocolate",
    name: "Hot chocolate",
    h1: "Gluten-free hot chocolate",
    seoTitle: "Gluten-Free Hot Chocolate | Sift",
    description:
      "Hot chocolate stirred from a chocolate bar with no barley malt, not from a cocoa mix. Optional marshmallows you have read.",
    emoji: "☕",
    category: "breakfast",
    yieldLabel: "2 large mugs",
    prepMinutes: 5,
    cookMinutes: 8,
    totalMinutes: 13,
    cuisine: "American",
    recipeCategory: "Beverage",
    keywords: "gluten free hot chocolate",
    summary:
      "Hot chocolate is milk and chocolate. A malted cocoa mix is a different drink. Stir this from a bar whose label does not list malt, and skip the cookie stir-stick.",
    glutenHides: [
      "Malted milk powder and some hot-cocoa envelopes contain barley malt. The word malt on that envelope is the ingredient to avoid.",
      "The chocolate bar can contain malt even when the cocoa powder in the cupboard does not.",
      "Marshmallows are often fine, and some holiday shapes are molded with wheat starch or stuck to a wheat cookie.",
    ],
    swaps: [
      { instead: "A cocoa mix", use: "Chopped chocolate with no malt on the label, melted into milk.", term: "Malt" },
      { instead: "A cookie or pretzel garnish", use: "Nothing, or marshmallows from a bag you have read." },
    ],
    flourBlend: false,
    ingredients: [
      { quantity: "2 cups", name: "whole milk" },
      { quantity: "1/2 cup", name: "heavy cream" },
      { quantity: "4 oz", name: "chopped chocolate with no malt on the label" },
      { quantity: "1 tbsp", name: "sugar, or to taste" },
      { quantity: "1/4 tsp", name: "vanilla extract" },
      { quantity: "a pinch", name: "salt" },
    ],
    steps: [
      "Heat the milk and cream in a saucepan until steaming.",
      "Take the pan off the heat. Add the chocolate, sugar, vanilla, and salt. Whisk until the chocolate is melted and the surface looks smooth.",
      "Pour into mugs. Add marshmallows only from a package you have read.",
    ],
    crossContact: [
      "A saucepan that held malted cocoa needs a wash first. Malt film is sweet and easy to miss.",
      "Do not stir with a candy-cane spoon that was in someone else's wheat cookie mug.",
    ],
    terms: ["Malt"],
  },
];

const KNOWN_TERMS = new Set(GLUTEN_TERMS.map((t) => t.term));

for (const recipe of HOLIDAY_RECIPES) {
  if (recipe.seoTitle.length > 60) {
    throw new Error(`Holiday SEO title is ${recipe.seoTitle.length} characters: ${recipe.seoTitle}`);
  }
  if (recipe.description.length > 155) {
    throw new Error(`Holiday description is ${recipe.description.length} characters: ${recipe.description}`);
  }
  for (const term of recipe.terms) {
    if (!KNOWN_TERMS.has(term)) {
      throw new Error(`Unknown ingredient-guide term on ${recipe.slug}: ${term}`);
    }
  }
  for (const swap of recipe.swaps) {
    if (swap.term && !KNOWN_TERMS.has(swap.term)) {
      throw new Error(`Unknown swap term on ${recipe.slug}: ${swap.term}`);
    }
  }
}

const SLUGS = new Set(HOLIDAY_RECIPES.map((r) => r.slug));
if (SLUGS.size !== HOLIDAY_RECIPES.length) {
  throw new Error("Duplicate holiday recipe slug");
}

export function findHolidayRecipe(slug: string): HolidayRecipe | undefined {
  return HOLIDAY_RECIPES.find((r) => r.slug === slug);
}

export function holidayRecipesForTerm(term: string): HolidayRecipe[] {
  const key = term.toLowerCase();
  return HOLIDAY_RECIPES.filter((r) => r.terms.some((t) => t.toLowerCase() === key));
}

export function relatedHolidayRecipes(slug: string, count = 3): HolidayRecipe[] {
  const current = findHolidayRecipe(slug);
  if (!current) return HOLIDAY_RECIPES.slice(0, count);
  const same = HOLIDAY_RECIPES.filter((r) => r.category === current.category && r.slug !== slug);
  const rest = HOLIDAY_RECIPES.filter((r) => r.category !== current.category && r.slug !== slug);
  return [...same, ...rest].slice(0, count);
}

export function formatMinutes(mins: number): string {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}

export function isoDuration(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h && m) return `PT${h}H${m}M`;
  if (h) return `PT${h}H`;
  return `PT${m}M`;
}
