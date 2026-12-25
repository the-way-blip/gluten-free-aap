import Link from "next/link";
import type { Metadata } from "next";
import { SEED_RESTAURANTS } from "@/lib/seed-restaurants";
import { slugify, SITE, socialMeta } from "@/lib/seo";
import { GuideCta } from "@/components/GuideCta";
import { CUISINE_HUBS } from "@/lib/cuisine-hubs";

const title = "Gluten-Free Restaurant Guides — What's Safe to Order | Sift";
const description =
  "Gluten-free guides for 80+ US restaurant chains: what's naturally gluten-free, what to modify, shared-fryer risks, and how to order safely with celiac.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/eat" },
  ...socialMeta(title, description, `${SITE}/eat`, "website"),
};

export default function EatIndexPage() {
  const byCategory = new Map<string, typeof SEED_RESTAURANTS>();
  for (const r of SEED_RESTAURANTS) {
    const list = byCategory.get(r.category) ?? [];
    list.push(r);
    byCategory.set(r.category, list);
  }
  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <h1 className="font-display text-3xl font-semibold text-grain-900">
        Gluten-free restaurant guides
      </h1>
      <p className="mt-2 text-gray-600">
        What&apos;s safe to order at {SEED_RESTAURANTS.length}+ US chains — including
        shared-fryer risks and celiac-level ordering tips. Guidance, not medical
        advice; menus vary by location, so always confirm with staff.
      </p>
      <GuideCta
        placement="top"
        pageType="eat"
        slug="index"
        text="Sift re-grades every restaurant for your strictness level — shared fryers, oats, traces and all."
      />
      <section className="mt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
          Browse by cuisine
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/gluten-free-fast-food" className="chip bg-leaf-50 font-semibold text-leaf-700 hover:bg-leaf-100">
            Fast food
          </Link>
          {CUISINE_HUBS.map((h) => (
            <Link
              key={h.slug}
              href={`/${h.slug}`}
              className="chip bg-leaf-50 font-semibold text-leaf-700 hover:bg-leaf-100"
            >
              {h.label}
            </Link>
          ))}
        </div>
      </section>
      {[...byCategory.entries()].map(([cat, list]) => (
        <section key={cat} className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400">{cat}</h2>
          <ul className="mt-2 space-y-1">
            {list.map((r) => (
              <li key={r.id}>
                <Link href={`/eat/${slugify(r.name)}`} className="font-semibold text-leaf-700 underline">
                  Is {r.name} gluten-free?
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <GuideCta
        pageType="eat"
        slug="index"
        text="Get grades personalized to how careful you need to be."
      />
    </main>
  );
}
