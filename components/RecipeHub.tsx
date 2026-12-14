import Link from "next/link";
import { SITE, breadcrumbLd, faqLd } from "@/lib/seo";
import { GuideCta, JsonLd } from "@/components/GuideCta";
import { recipeSlug } from "@/lib/recipe-pages";
import {
  RECIPE_HUBS,
  recipesForHub,
  type RecipeHub as Hub,
} from "@/lib/recipe-hubs";

/** Shared renderer for a recipe category hub (e.g. /gluten-free-dinner-recipes). */
export function RecipeHub({ hub }: { hub: Hub }) {
  const recipes = recipesForHub(hub);
  const others = RECIPE_HUBS.filter((h) => h.slug !== hub.slug);

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: recipes.map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: r.title,
      url: `${SITE}/gluten-free-recipes/${recipeSlug(r)}`,
    })),
  };

  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Gluten-free recipes", path: "/gluten-free-recipes" },
            { name: hub.label, path: `/${hub.slug}` },
          ]),
          faqLd(hub.faqs),
          itemList,
        ]}
      />
      <p className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
        <Link href="/gluten-free-recipes" className="hover:underline">Gluten-free recipes</Link>
      </p>
      <h1 className="font-display mt-1 text-3xl font-semibold text-grain-900">
        {hub.h1}
      </h1>
      <p className="mt-3 leading-relaxed text-gray-700">{hub.intro}</p>

      <GuideCta
        placement="top"
        pageType="recipes"
        slug={hub.slug}
        text={`Have a ${hub.label.toLowerCase()} recipe that isn't gluten-free? Share the link to Sift and it suggests the swaps.`}
      />

      <ul className="mt-6 space-y-3">
        {recipes.map((r) => (
          <li key={r.id} className="card p-4">
            <div className="flex items-center justify-between gap-3">
              <Link href={`/gluten-free-recipes/${recipeSlug(r)}`} className="font-semibold text-leaf-700 underline">
                {r.title}
              </Link>
              <span className="chip shrink-0 bg-grain-100 text-grain-800">{r.time} min</span>
            </div>
            <p className="mt-1 text-sm text-gray-600">{r.description}</p>
          </li>
        ))}
      </ul>

      <h2 className="font-display mt-8 text-xl font-semibold text-grain-900">FAQ</h2>
      <dl className="mt-3 space-y-4">
        {hub.faqs.map((f) => (
          <div key={f.q}>
            <dt className="font-semibold text-grain-900">{f.q}</dt>
            <dd className="mt-1 text-gray-700">{f.a}</dd>
          </div>
        ))}
      </dl>

      <GuideCta
        pageType="recipes"
        slug={hub.slug}
        text="Sift turns any recipe gluten-free and tailors it to how strict you need to be."
      />

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
          More gluten-free recipes
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {others.map((h) => (
            <Link
              key={h.slug}
              href={`/${h.slug}`}
              className="chip bg-leaf-50 font-semibold text-leaf-700 hover:bg-leaf-100"
            >
              {h.label}
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm text-gray-500">
          Also:{" "}
          <Link href="/gluten-free-recipes" className="font-semibold text-leaf-700 underline">all recipes</Link>{" "}
          ·{" "}
          <Link href="/holiday" className="font-semibold text-leaf-700 underline">holiday recipes</Link>{" "}
          ·{" "}
          <Link href="/gf" className="font-semibold text-leaf-700 underline">is it gluten-free?</Link>
        </p>
      </section>

      <p className="mt-8 text-xs leading-relaxed text-gray-400">
        Each recipe is gluten-free as written. Formulations vary by brand, so
        always confirm the label on packaged ingredients.
      </p>
    </main>
  );
}
