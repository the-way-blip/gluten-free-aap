import type { MetadataRoute } from "next";
import { SEED_RESTAURANTS } from "@/lib/seed-restaurants";
import { GLUTEN_TERMS } from "@/lib/gluten-reference";
import { slugify, SITE } from "@/lib/seo";
import { BRAND_CATEGORIES } from "@/lib/gf-brands";
import { brandCategorySlug } from "@/lib/brand-pages";
import { PUBLIC_RECIPES, recipeSlug } from "@/lib/recipe-pages";
import { LEARN_GUIDES } from "@/lib/learn-content";
import { learnSlug } from "@/lib/learn-pages";
import { HOLIDAY_RECIPES } from "@/lib/holiday-recipes";
import { CUISINE_HUBS } from "@/lib/cuisine-hubs";
import { RECIPE_HUBS } from "@/lib/recipe-hubs";

/**
 * Sitemap entries. `lastmod` is included only when that page's data has a real
 * content-updated date. A single build timestamp on every URL is not a date.
 */
function entry(url: string, updated?: string): MetadataRoute.Sitemap[number] {
  return updated ? { url, lastModified: updated } : { url };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    entry(SITE),
    entry(`${SITE}/download`),
    entry(`${SITE}/eat`),
    entry(`${SITE}/gf`),
    entry(`${SITE}/learn`),
    entry(`${SITE}/learn/make-any-recipe-gluten-free`),
    ...LEARN_GUIDES.map((g) => entry(`${SITE}/learn/${learnSlug(g)}`)),
    entry(`${SITE}/gluten-free-fast-food`),
    ...CUISINE_HUBS.map((h) => entry(`${SITE}/${h.slug}`)),
    entry(`${SITE}/gluten-free-brands`),
    ...BRAND_CATEGORIES.map((c) => entry(`${SITE}/gluten-free-brands/${brandCategorySlug(c)}`)),
    entry(`${SITE}/gluten-free-recipes`),
    ...RECIPE_HUBS.map((h) => entry(`${SITE}/${h.slug}`)),
    entry(`${SITE}/holiday`),
    ...HOLIDAY_RECIPES.map((r) => entry(`${SITE}/holiday/${r.slug}`)),
    ...PUBLIC_RECIPES.map((r) => entry(`${SITE}/gluten-free-recipes/${recipeSlug(r)}`)),
    ...SEED_RESTAURANTS.map((r) => entry(`${SITE}/eat/${slugify(r.name)}`, r.updated)),
    ...GLUTEN_TERMS.map((t) => entry(`${SITE}/gf/${slugify(t.term)}`)),
  ];
  // Ingredient terms and guides can share a slug. List each URL once.
  return entries.filter((e, i, all) => all.findIndex((o) => o.url === e.url) === i);
}
