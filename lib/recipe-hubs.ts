/**
 * Recipe category hubs (e.g. /gluten-free-dinner-recipes, /gluten-free-italian-recipes).
 * Each targets a high-volume "gluten-free <category> recipes" query and links to
 * every matching recipe, doubling as an internal-link hub into the recipe pages.
 *
 * Root-level static routes (app/gluten-free-<slug>/page.tsx) so they never collide
 * with the /gluten-free-recipes/[slug] recipe detail route. Only hubs with enough
 * matching recipes are published.
 */

import { PUBLIC_RECIPES } from "@/lib/recipe-pages";
import type { Recipe } from "@/lib/types";

/** A hub needs at least this many recipes to be worth publishing. */
export const MIN_RECIPES = 4;

export interface RecipeHub {
  /** Served at /<slug>. */
  slug: string;
  /** Short label, e.g. "Dinner" or "Italian". */
  label: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
  match: (r: Recipe) => boolean;
  faqs: { q: string; a: string }[];
}

const ALL_HUBS: RecipeHub[] = [
  // ── By meal ──
  {
    slug: "gluten-free-dinner-recipes",
    label: "Dinner",
    h1: "Easy gluten-free dinner recipes",
    title: "Easy Gluten-Free Dinner Recipes | Sift",
    description:
      "Gluten-free dinner recipes that are gluten-free as written — skillet meals, sheet-pan dinners and more, each with a note on what to check.",
    intro:
      "Weeknight-friendly dinners that are gluten-free as written — no special-occasion effort required. Each recipe notes the one or two labels to check (broth, soy sauce, seasoning) so dinner stays gluten-free.",
    match: (r) => r.mealType === "dinner",
    faqs: [
      {
        q: "What's an easy gluten-free dinner?",
        a: "Naturally gluten-free dinners build on a protein plus rice, potatoes or corn — grilled chicken and rice, taco bowls, or a sheet-pan salmon. The recipes below are gluten-free as written; just confirm sauces and broths are gluten-free.",
      },
      {
        q: "How do I keep a dinner recipe gluten-free?",
        a: "Swap soy sauce for tamari, thicken with cornstarch instead of flour, use certified gluten-free broth, and skip breading or use gluten-free panko. Each recipe calls out its specific check.",
      },
    ],
  },
  {
    slug: "gluten-free-breakfast-recipes",
    label: "Breakfast",
    h1: "Gluten-free breakfast recipes",
    title: "Gluten-Free Breakfast Recipes | Sift",
    description:
      "Gluten-free breakfast recipes beyond toast — eggs, bowls, pancakes and bakes that are gluten-free as written, with a note on what to check.",
    intro:
      "Breakfast is easy to keep gluten-free once you get past the cereal aisle: eggs, potatoes, yogurt bowls and gluten-free pancakes all work. These recipes are gluten-free as written, with a note on the one ingredient to double-check.",
    match: (r) => r.mealType === "breakfast",
    faqs: [
      {
        q: "What can I eat for a gluten-free breakfast?",
        a: "Eggs, bacon, potatoes, fruit and plain yogurt are naturally gluten-free. For pancakes, waffles or muffins, use a certified gluten-free flour blend — the recipes below show how.",
      },
      {
        q: "Are oats okay for a gluten-free breakfast?",
        a: "Oats are naturally gluten-free but usually cross-contaminated with wheat, so use certified gluten-free oats for oatmeal, granola or overnight oats.",
      },
    ],
  },
  {
    slug: "gluten-free-dessert-recipes",
    label: "Desserts",
    h1: "Gluten-free dessert recipes",
    title: "Gluten-Free Dessert Recipes | Sift",
    description:
      "Gluten-free dessert recipes — cookies, cakes and treats that are gluten-free as written, with a note on the gluten-free flour and mix-ins to use.",
    intro:
      "You don't have to give up dessert — a good 1-to-1 gluten-free flour blend handles most cookies, cakes and quick breads. These recipes are gluten-free as written, with a note on the flour and any mix-ins to check.",
    match: (r) => r.mealType === "dessert" || r.cuisine === "dessert",
    faqs: [
      {
        q: "What flour works best for gluten-free desserts?",
        a: "A 1-to-1 (cup-for-cup) gluten-free flour blend works for most cookies, cakes and quick breads. Almond and coconut flour behave differently, so follow a recipe written for them rather than substituting.",
      },
      {
        q: "Is chocolate gluten-free for baking?",
        a: "Pure chocolate and cocoa are gluten-free, but watch for cookie pieces, malt or 'may contain wheat' lines on chips and bars. Choose a certified gluten-free chocolate to be sure.",
      },
    ],
  },
  {
    slug: "gluten-free-lunch-recipes",
    label: "Lunch",
    h1: "Gluten-free lunch recipes",
    title: "Gluten-Free Lunch Recipes | Sift",
    description:
      "Gluten-free lunch recipes that travel — bowls, salads and wraps that are gluten-free as written, with a note on what to check.",
    intro:
      "Lunch without the sandwich: grain bowls, big salads and lettuce or corn wraps all pack well and stay gluten-free. These recipes are gluten-free as written, with a note on dressings and add-ins to check.",
    match: (r) => r.mealType === "lunch",
    faqs: [
      {
        q: "What's a good gluten-free lunch for work?",
        a: "Build a bowl: a grain like rice or quinoa, a protein, vegetables and a gluten-free dressing. Salads and corn-tortilla wraps also travel well — just confirm the dressing and any croutons or crispy toppings.",
      },
      {
        q: "Are salad dressings gluten-free?",
        a: "Many are, but some use soy sauce, malt vinegar or wheat-based thickeners. Check the label or make a simple oil-and-vinegar dressing.",
      },
    ],
  },
  {
    slug: "gluten-free-soup-recipes",
    label: "Soups",
    h1: "Gluten-free soup recipes",
    title: "Gluten-Free Soup Recipes | Sift",
    description:
      "Gluten-free soup recipes — hearty, naturally gluten-free soups and stews, with a note on the broth and thickener to check.",
    intro:
      "Most soups are naturally gluten-free once you handle two things: the broth and the thickener. These recipes are gluten-free as written and show how to keep them that way.",
    match: (r) => r.mealType === "soup",
    faqs: [
      {
        q: "Is broth gluten-free?",
        a: "Some broths and bouillon cubes use wheat or barley-based flavorings, so choose one labeled gluten-free. Homemade stock from bones and vegetables is naturally gluten-free.",
      },
      {
        q: "How do I thicken soup without flour?",
        a: "Use cornstarch or arrowroot (mixed with cold water first), puree some of the vegetables, or add rice or gluten-free pasta. Avoid a traditional flour roux.",
      },
    ],
  },
  {
    slug: "gluten-free-side-dishes",
    label: "Side dishes",
    h1: "Gluten-free side dishes",
    title: "Gluten-Free Side Dish Recipes | Sift",
    description:
      "Gluten-free side dishes for any meal — vegetables, grains and potatoes that are gluten-free as written, with a note on what to check.",
    intro:
      "Sides are where naturally gluten-free foods shine: roasted vegetables, potatoes, rice and corn. These recipes are gluten-free as written, with a note on any sauce or topping to check.",
    match: (r) => r.mealType === "side",
    faqs: [
      {
        q: "What are easy gluten-free side dishes?",
        a: "Roasted or steamed vegetables, baked or mashed potatoes, rice, quinoa and corn are all naturally gluten-free. Watch only for flour-thickened sauces, breadcrumb toppings and seasoning blends.",
      },
      {
        q: "Is cornbread gluten-free?",
        a: "Traditional cornbread usually mixes in wheat flour, so it isn't. Use a gluten-free cornbread recipe made with cornmeal and a gluten-free flour blend.",
      },
    ],
  },
  // ── By cuisine ──
  {
    slug: "gluten-free-italian-recipes",
    label: "Italian",
    h1: "Gluten-free Italian recipes",
    title: "Gluten-Free Italian Recipes | Sift",
    description:
      "Gluten-free Italian recipes — pasta, risotto and more that are gluten-free as written, with a note on the gluten-free pasta and flour to use.",
    intro:
      "Italian cooking leans on pasta and bread, but gluten-free pasta and a few swaps make it work. These recipes are gluten-free as written, with a note on the pasta or flour to use.",
    match: (r) => r.cuisine === "italian",
    faqs: [
      {
        q: "What Italian food is gluten-free?",
        a: "Risotto, polenta, many sauces, and dishes built on grilled meat or vegetables are naturally gluten-free. Pasta and bread need gluten-free versions — use certified gluten-free pasta cooked in its own pot of water.",
      },
      {
        q: "Is risotto gluten-free?",
        a: "Risotto is made from rice, so it's gluten-free — as long as the broth is gluten-free and no flour is used to thicken it.",
      },
    ],
  },
  {
    slug: "gluten-free-mexican-recipes",
    label: "Mexican",
    h1: "Gluten-free Mexican recipes",
    title: "Gluten-Free Mexican Recipes | Sift",
    description:
      "Gluten-free Mexican recipes — tacos, bowls and more built on corn and naturally gluten-free ingredients, with a note on what to check.",
    intro:
      "Mexican food is one of the easiest cuisines to keep gluten-free: corn tortillas, rice, beans and grilled meats do most of the work. These recipes are gluten-free as written, with a note on tortillas and seasoning.",
    match: (r) => r.cuisine === "mexican",
    faqs: [
      {
        q: "Is Mexican food gluten-free?",
        a: "Much of it is — corn tortillas, rice, beans and grilled meats are naturally gluten-free. The things to watch are flour tortillas, fried shells and some seasoning blends or taco kits that contain wheat.",
      },
      {
        q: "Are corn tortillas gluten-free?",
        a: "100% corn tortillas are gluten-free. Some are a corn-wheat blend, so check the ingredients and confirm it's all corn.",
      },
    ],
  },
  {
    slug: "gluten-free-asian-recipes",
    label: "Asian",
    h1: "Gluten-free Asian recipes",
    title: "Gluten-Free Asian Recipes | Sift",
    description:
      "Gluten-free Asian recipes — stir-fries, rice bowls and noodles that are gluten-free as written, with a note on the soy sauce swap to use.",
    intro:
      "The one thing to fix across Asian cooking is soy sauce — it's brewed with wheat. Swap in tamari and most stir-fries, rice bowls and rice-noodle dishes are easy to keep gluten-free. These recipes are gluten-free as written.",
    match: (r) => r.cuisine === "asian",
    faqs: [
      {
        q: "What soy sauce is gluten-free?",
        a: "Use tamari or a soy sauce specifically labeled gluten-free. Regular soy sauce — and sauces made from it, like teriyaki and hoisin — is brewed with wheat.",
      },
      {
        q: "Are rice noodles gluten-free?",
        a: "Rice noodles are usually 100% rice and gluten-free. A few add wheat, so check the package; 100% buckwheat soba is another gluten-free option.",
      },
    ],
  },
  {
    slug: "gluten-free-indian-recipes",
    label: "Indian",
    h1: "Gluten-free Indian recipes",
    title: "Gluten-Free Indian Recipes | Sift",
    description:
      "Gluten-free Indian recipes — curries and rice dishes that are naturally gluten-free, with a note on what to check (asafoetida, naan, some spice blends).",
    intro:
      "A lot of Indian cooking is naturally gluten-free — curries, dals and rice dishes built on spices, lentils and vegetables. The watch-outs are naan and roti, asafoetida (often cut with wheat) and a few spice blends. These recipes are gluten-free as written.",
    match: (r) => r.cuisine === "indian",
    faqs: [
      {
        q: "Is Indian food gluten-free?",
        a: "Many curries, dals and rice dishes are naturally gluten-free. Avoid naan, roti and other wheat breads, and check that your asafoetida (hing) is gluten-free, since it's often blended with wheat flour.",
      },
      {
        q: "Is rice gluten-free?",
        a: "Plain rice — basmati, jasmine, brown or white — is naturally gluten-free, which makes it the backbone of gluten-free Indian meals.",
      },
    ],
  },
  {
    slug: "gluten-free-mediterranean-recipes",
    label: "Mediterranean",
    h1: "Gluten-free Mediterranean recipes",
    title: "Gluten-Free Mediterranean Recipes | Sift",
    description:
      "Gluten-free Mediterranean recipes — grilled proteins, vegetables and legumes that are naturally gluten-free, with a note on what to check.",
    intro:
      "Mediterranean food is a natural fit for gluten-free eating: grilled proteins, vegetables, olive oil, legumes and rice carry most dishes. The things to watch are pita, couscous and bulgur. These recipes are gluten-free as written.",
    match: (r) => r.cuisine === "mediterranean",
    faqs: [
      {
        q: "Is Mediterranean food gluten-free?",
        a: "Much of it is — grilled meats and fish, salads, hummus, roasted vegetables and rice are naturally gluten-free. Avoid pita bread, couscous and bulgur, which are wheat.",
      },
      {
        q: "Is couscous gluten-free?",
        a: "No — couscous is made from wheat (semolina). Use rice, quinoa or millet in its place.",
      },
    ],
  },
  {
    slug: "gluten-free-french-recipes",
    label: "French",
    h1: "Gluten-free French recipes",
    title: "Gluten-Free French Recipes | Sift",
    description:
      "Gluten-free French recipes — naturally gluten-free classics and swaps for the flour-based ones, with a note on what to check.",
    intro:
      "French cooking relies on butter, cream, eggs and wine more than flour, so many classics are naturally gluten-free — and the floury ones swap cleanly. These recipes are gluten-free as written, with a note on any thickener to check.",
    match: (r) => r.cuisine === "french",
    faqs: [
      {
        q: "What French food is gluten-free?",
        a: "Dishes built on eggs, cream, butter and wine — like many egg bakes, braises and sauces — are often naturally gluten-free. Watch for flour used to thicken sauces or dust pans, and for bread and pastry.",
      },
      {
        q: "How do I thicken a French sauce without flour?",
        a: "Reduce the sauce to concentrate it, or thicken with a little cornstarch or arrowroot slurry instead of a traditional flour roux.",
      },
    ],
  },
];

/** Hubs with enough matching recipes to publish. */
export const RECIPE_HUBS: RecipeHub[] = ALL_HUBS.filter(
  (h) => PUBLIC_RECIPES.filter(h.match).length >= MIN_RECIPES,
);

export function findRecipeHub(slug: string): RecipeHub | undefined {
  return RECIPE_HUBS.find((h) => h.slug === slug);
}

export function recipesForHub(hub: RecipeHub): Recipe[] {
  return PUBLIC_RECIPES.filter(hub.match).sort((a, b) => a.time - b.time);
}
