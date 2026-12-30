import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SEED_RESTAURANTS } from "@/lib/seed-restaurants";
import { slugify, SITE, breadcrumbLd, faqLd, articleLd, STRICT_CELIAC, socialMeta, questionTitle, metaDescription } from "@/lib/seo";
import { GuideCta } from "@/components/GuideCta";
import { GuideFreshness } from "@/components/GuideFreshness";
import { gradeFor, GRADE_LABELS } from "@/lib/grading";
import type { Restaurant } from "@/lib/types";

/**
 * Public, server-rendered SEO guide for one restaurant chain.
 * Unknown slugs 404 at the route (dynamicParams off). On-demand rendering
 * was caching notFound() as HTTP 200.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return SEED_RESTAURANTS.map((r) => ({ slug: slugify(r.name) }));
}

function find(slug: string) {
  return SEED_RESTAURANTS.find((r) => slugify(r.name) === slug);
}

function fryerAnswer(r: Restaurant): string {
  if (r.fryer === "none")
    return `${r.name} doesn't use a deep fryer, so there's no shared-fryer risk.`;
  if (r.fryer === "dedicated")
    return `No. ${r.name} cooks fries in a dedicated fryer, so they don't share oil with breaded food. Confirm at your location, since practices can vary.`;
  if (r.fryer === "unknown")
    return `${r.name}'s own allergen information doesn't say how fried food is cooked, so treat the fryer as unconfirmed and ask before you order it.`;
  if (r.dedicatedFryer)
    return `There's no shared-fryer risk at ${r.name}.`;
  return `Yes. Fried food at ${r.name} shares oil with breaded items, so fried foods can pick up gluten even when the item itself has none. Cross-contact varies by kitchen.`;
}

function fryerChip(r: Restaurant): { label: string; cls: string } {
  if (r.fryer === "unknown") return { label: "Fryer not confirmed", cls: "bg-grain-100 text-grain-800" };
  if (r.fryer === "none") return { label: "No fryer", cls: "bg-leaf-50 text-leaf-700" };
  if (r.fryer === "dedicated" || r.dedicatedFryer)
    return { label: "Dedicated fryer", cls: "bg-leaf-50 text-leaf-700" };
  return { label: "Shared fryer — caution", cls: "bg-clay-100 text-clay-800" };
}

function descriptionFor(r: Restaurant): string {
  return (
    metaDescription(r.summary) ||
    metaDescription(
      `What to order gluten-free at ${r.name}. Confirm the menu and the kitchen with staff before you go.`
    )
  );
}

function faqsFor(r: Restaurant) {
  const strict = gradeFor(r, STRICT_CELIAC);
  return [
    {
      q: `Does ${r.name} have a gluten-free menu?`,
      a: r.hasGfMenu
        ? `Yes. ${r.name} publishes a gluten-free or allergen menu. Ask for it when you order, and confirm with staff since items vary by location.`
        : `${r.name} doesn't publish a dedicated gluten-free menu, so stick to the naturally gluten-free and modifiable items above and confirm with staff.`,
    },
    { q: `Does ${r.name} use a shared fryer?`, a: fryerAnswer(r) },
    {
      q: `How does Sift grade ${r.name} for a strict gluten-free diet?`,
      a: `Sift grades ${r.name} ${strict.letter} (${GRADE_LABELS[strict.letter].toLowerCase()}) for a highest-caution gluten-free diner, versus ${r.baseGrade} for someone only avoiding gluten as an ingredient. ${strict.reasons.join(" ")}`,
    },
  ];
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = find(params.slug);
  if (!r) return {};
  const url = `${SITE}/eat/${params.slug}`;
  const title = questionTitle(r.name);
  const description = descriptionFor(r);
  return {
    title,
    description,
    alternates: { canonical: url },
    ...socialMeta(title, description, url),
  };
}

const STATUS_LABEL: Record<string, { label: string; cls: string }> = {
  "naturally-gf": { label: "Naturally gluten-free", cls: "bg-leaf-100 text-leaf-800" },
  "gf-modifiable": { label: "Gluten-free if modified", cls: "bg-grain-100 text-grain-800" },
  "gf-menu-item": { label: "On the GF menu", cls: "bg-leaf-100 text-leaf-800" },
  risky: { label: "Risky — skip or verify", cls: "bg-clay-100 text-clay-800" },
};

export default function EatPage({ params }: { params: { slug: string } }) {
  const r = find(params.slug);
  if (!r) notFound();
  const faqs = faqsFor(r);
  const strict = gradeFor(r, STRICT_CELIAC);
  const fryer = fryerChip(r);
  const description = descriptionFor(r);
  const related = SEED_RESTAURANTS.filter(
    (o) => o.category === r.category && o.id !== r.id
  ).slice(0, 6);
  const path = `/eat/${params.slug}`;
  const ld = [
    breadcrumbLd([
      { name: "Restaurant guides", path: "/eat" },
      { name: r.name, path },
    ]),
    articleLd({
      headline: `Is ${r.name} gluten-free?`,
      description,
      path,
      dateModified: r.verified,
    }),
    faqLd(faqs),
  ];

  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <p className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
        <Link href="/eat" className="hover:underline">Gluten-free restaurant guides</Link>
      </p>
      <h1 className="font-display mt-1 text-3xl font-semibold text-grain-900">
        Is {r.name} gluten-free?
      </h1>
      <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
        <span className="chip bg-leaf-50 text-leaf-700">Best-case grade: {r.baseGrade}</span>
        <span className="chip bg-grain-100 text-grain-800">Highest-caution grade: {strict.letter}</span>
        <span className={`chip ${fryer.cls}`}>{fryer.label}</span>
        {r.hasGfMenu && <span className="chip bg-grain-100 text-grain-800">Has a GF menu</span>}
      </div>

      <p className="mt-4 leading-relaxed text-gray-700">{r.summary}</p>
      <GuideFreshness verified={r.verified} sources={r.sources} />

      <GuideCta
        placement="top"
        pageType="eat"
        slug={params.slug}
        text={`This is the best-case grade. Sift re-grades ${r.name} for your strictness level — shared fryers, oats, traces and all.`}
      />

      <h2 className="font-display mt-8 text-xl font-semibold text-grain-900">
        Gluten-free options at {r.name}
      </h2>
      <ul className="mt-3 space-y-3">
        {r.menu.map((m, i) => {
          const st = STATUS_LABEL[m.status] ?? STATUS_LABEL.risky;
          return (
            <li key={i} className="card p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold text-grain-900">{m.name}</span>
                <span className={`chip shrink-0 ${st.cls}`}>{st.label}</span>
              </div>
              {m.note && <p className="mt-1 text-sm text-gray-600">{m.note}</p>}
            </li>
          );
        })}
      </ul>

      {r.orderingTips.length > 0 && (
        <>
          <h2 className="font-display mt-8 text-xl font-semibold text-grain-900">
            How to order gluten-free at {r.name}
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700">
            {r.orderingTips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </>
      )}

      <h2 className="font-display mt-8 text-xl font-semibold text-grain-900">
        {r.name} gluten-free FAQ
      </h2>
      <dl className="mt-3 space-y-4">
        {faqs.map((f) => (
          <div key={f.q}>
            <dt className="font-semibold text-grain-900">{f.q}</dt>
            <dd className="mt-1 text-gray-700">{f.a}</dd>
          </div>
        ))}
      </dl>

      <GuideCta
        pageType="eat"
        slug={params.slug}
        text="The best-case grade assumes a relaxed eater. Sift re-grades every restaurant for your comfort level — shared fryers, oats, traces and all."
      />

      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
            More {r.category.toLowerCase()} guides
          </h2>
          <ul className="mt-2 space-y-1">
            {related.map((o) => (
              <li key={o.id}>
                <Link href={`/eat/${slugify(o.name)}`} className="font-semibold text-leaf-700 underline">
                  Is {o.name} gluten-free?
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-8 text-xs leading-relaxed text-gray-400">
        Guidance, not medical advice. Menus, ingredients and kitchen practices
        vary by location and change over time — always confirm with staff before
        ordering. <Link href="/eat" className="underline">All restaurant guides</Link>
      </p>
    </main>
  );
}
