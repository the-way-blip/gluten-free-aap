import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HolidayCta } from "@/components/HolidayCta";
import { HolidayDisclaimer } from "@/components/HolidayDisclaimer";
import { JsonLd } from "@/components/GuideCta";
import { SITE, breadcrumbLd, slugify } from "@/lib/seo";
import {
  HOLIDAY_RECIPES,
  findHolidayRecipe,
  formatMinutes,
  isoDuration,
  relatedHolidayRecipes,
} from "@/lib/holiday-recipes";

export function generateStaticParams() {
  return HOLIDAY_RECIPES.map((r) => ({ slug: r.slug }));
}

/** Slugs outside the recipe list 404 instead of rendering an empty page. */
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = findHolidayRecipe(params.slug);
  if (!r) notFound();
  const url = `${SITE}/holiday/${r.slug}`;
  return {
    title: r.seoTitle,
    description: r.description,
    alternates: { canonical: `/holiday/${r.slug}` },
    openGraph: {
      title: r.seoTitle,
      description: r.description,
      url,
      siteName: "Sift",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: r.seoTitle,
      description: r.description,
    },
  };
}

export default function HolidayRecipePage({ params }: { params: { slug: string } }) {
  const r = findHolidayRecipe(params.slug);
  if (!r) notFound();
  const more = relatedHolidayRecipes(r.slug);
  const url = `${SITE}/holiday/${r.slug}`;

  const ld = [
    breadcrumbLd([
      { name: "Sift", path: "/" },
      { name: "Gluten-free holidays", path: "/holiday" },
      { name: r.name, path: `/holiday/${r.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Recipe",
      name: r.h1,
      description: r.summary,
      image: [`${url}/opengraph-image`],
      author: { "@type": "Organization", name: "Sift" },
      datePublished: "2026-12-03",
      prepTime: isoDuration(r.prepMinutes),
      ...(r.cookMinutes > 0 ? { cookTime: isoDuration(r.cookMinutes) } : {}),
      totalTime: isoDuration(r.totalMinutes),
      recipeYield: r.yieldLabel,
      recipeCategory: r.recipeCategory,
      recipeCuisine: r.cuisine,
      keywords: r.keywords,
      suitableForDiet: "https://schema.org/GlutenFreeDiet",
      recipeIngredient: r.ingredients.map((i) => `${i.quantity} ${i.name}`.trim()),
      recipeInstructions: r.steps.map((text) => ({ "@type": "HowToStep", text })),
    },
  ];

  return (
    <main className="mx-auto max-w-2xl px-5 py-8">
      <JsonLd data={ld} />
      <p className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
        <Link href="/holiday" className="hover:underline">
          Gluten-free holidays
        </Link>
      </p>
      <h1 className="font-display mt-1 text-3xl font-semibold leading-tight text-grain-900">{r.h1}</h1>
      <p className="mt-3 leading-relaxed text-gray-700">{r.summary}</p>
      <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
        <span className="chip bg-leaf-50 text-leaf-700">{formatMinutes(r.totalMinutes)}</span>
        <span className="chip bg-grain-100 text-grain-800">{r.yieldLabel}</span>
      </div>

      <HolidayCta slug={r.slug} tone="compact" />

      <h2 className="font-display mt-8 text-xl font-semibold text-grain-900">Where gluten hides</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700">
        {r.glutenHides.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2 className="font-display mt-8 text-xl font-semibold text-grain-900">Gluten-free swaps</h2>
      <ul className="mt-3 space-y-3">
        {r.swaps.map((swap) => (
          <li key={swap.instead} className="card p-3">
            <p className="text-sm font-semibold text-grain-900">Instead of {swap.instead}</p>
            <p className="mt-1 text-sm leading-relaxed text-gray-700">{swap.use}</p>
            {swap.term && (
              <p className="mt-2 text-sm">
                <Link href={`/gf/${slugify(swap.term)}`} className="font-semibold text-leaf-700 underline">
                  Is {swap.term.toLowerCase()} gluten-free?
                </Link>
              </p>
            )}
          </li>
        ))}
      </ul>

      {r.flourBlend && (
        <p className="mt-4 text-sm leading-relaxed text-gray-600">
          Use a 1-to-1 gluten-free flour blend that already lists xanthan gum or guar gum.
          If it has neither, add 3/4 teaspoon xanthan gum per cup of flour. Adding gum on top of a blend that already has it makes the bake gummy.
        </p>
      )}

      <h2 className="font-display mt-8 text-xl font-semibold text-grain-900">Recipe</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-700">
        {r.ingredients.map((i) => (
          <li key={`${i.quantity}-${i.name}`}>
            {i.quantity && <span className="font-semibold">{i.quantity} </span>}
            {i.name}
          </li>
        ))}
      </ul>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-gray-700">
        {r.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      <h2 className="font-display mt-8 text-xl font-semibold text-grain-900">
        Cross-contact in a holiday kitchen
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700">
        {r.crossContact.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <HolidayCta slug={r.slug} />

      {more.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
            More gluten-free holiday recipes
          </h2>
          <ul className="mt-2 space-y-1">
            {more.map((o) => (
              <li key={o.slug}>
                <Link href={`/holiday/${o.slug}`} className="font-semibold text-leaf-700 underline">
                  {o.h1}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <HolidayDisclaimer />
    </main>
  );
}
