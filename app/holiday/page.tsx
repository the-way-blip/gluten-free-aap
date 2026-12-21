import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { HolidayAdBanner } from "@/components/HolidayAdBanner";
import { HolidayCta } from "@/components/HolidayCta";
import { HolidayDisclaimer } from "@/components/HolidayDisclaimer";
import { JsonLd } from "@/components/GuideCta";
import { SITE, breadcrumbLd } from "@/lib/seo";
import {
  HOLIDAY_RECIPES,
  HOLIDAY_SECTIONS,
  formatMinutes,
} from "@/lib/holiday-recipes";

const TITLE = "Gluten-Free Holiday Recipes | Sift";
const DESCRIPTION =
  "Gluten-free Christmas cookies, pecan pie, stuffing, yule log, and more, with the swaps and a 7-day free Sift trial for your own recipes.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/holiday" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE}/holiday`,
    siteName: "Sift",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function HolidayPage() {
  const ld = [
    breadcrumbLd([
      { name: "Sift", path: "/" },
      { name: "Gluten-free holidays", path: "/holiday" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Gluten-free holiday recipes",
      itemListElement: HOLIDAY_RECIPES.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: r.h1,
        url: `${SITE}/holiday/${r.slug}`,
      })),
    },
  ];

  return (
    <main className="mx-auto max-w-2xl px-5 py-8">
      <JsonLd data={ld} />
      <Suspense fallback={null}>
        <HolidayAdBanner />
      </Suspense>

      <header className="relative overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-sage-600 via-leaf-600 to-leaf-700 px-5 pb-7 pt-7 text-white">
        <p className="text-xs font-bold tracking-[0.18em] text-leaf-100">GLUTEN-FREE HOLIDAYS</p>
        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight">
          Sad you can&apos;t have that favorite Christmas dessert?
        </h1>
        <p className="mt-3 text-base leading-relaxed text-leaf-50">
          Sift turns any recipe into a gluten-free one. The sugar cookies, the pecan pie, the stuffing on the card in the drawer.
        </p>
        <HolidayCta slug="holiday" tone="hero" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/holiday/sift-import.jpg"
          width={420}
          height={908}
          alt="Sift app: paste a recipe and see it rewritten gluten-free with the swaps shown"
          loading="lazy"
          className="mx-auto mt-6 w-56 rounded-2xl shadow-soft"
        />
      </header>

      <p className="mt-6 leading-relaxed text-gray-700">
        These are classic Christmas and holiday dishes, rewritten without wheat flour.
        Each page shows where gluten hides in the familiar version, the swaps, a full recipe, and how a shared kitchen puts gluten back in.
      </p>

      {HOLIDAY_SECTIONS.map((section) => {
        const recipes = HOLIDAY_RECIPES.filter((r) => r.category === section.id);
        return (
          <section key={section.id} className="mt-8">
            <h2 className="font-display text-xl font-semibold text-grain-900">{section.label}</h2>
            <ul className="mt-3 grid grid-cols-2 gap-3">
              {recipes.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/holiday/${r.slug}`}
                    className="card flex h-full flex-col p-3 transition active:scale-[.99]"
                  >
                    <span className="text-2xl" aria-hidden>
                      {r.emoji}
                    </span>
                    <span className="mt-2 font-semibold leading-snug text-grain-900">{r.name}</span>
                    <span className="mt-1 text-xs text-gray-500">
                      {formatMinutes(r.totalMinutes)} · {r.yieldLabel}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <HolidayCta slug="holiday" />

      <p className="mt-6 text-sm text-gray-600">
        More of the pantry, outside the holidays:{" "}
        <Link href="/gf/wheat" className="font-semibold text-leaf-700 underline">
          is wheat flour gluten-free?
        </Link>
        {" · "}
        <Link href="/gf/xanthan-gum" className="font-semibold text-leaf-700 underline">
          xanthan gum
        </Link>
        {" · "}
        <Link href="/learn/make-any-recipe-gluten-free" className="font-semibold text-leaf-700 underline">
          how to convert any recipe
        </Link>
        .
      </p>

      <HolidayDisclaimer />
    </main>
  );
}
