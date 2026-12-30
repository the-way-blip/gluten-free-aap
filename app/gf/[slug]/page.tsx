import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GLUTEN_TERMS, STATUS_META } from "@/lib/gluten-reference";
import { slugify, SITE, breadcrumbLd, faqLd, articleLd, socialMeta, questionTitle, metaDescription, titleCaseIngredient } from "@/lib/seo";
import { GuideCta } from "@/components/GuideCta";
import { GuideFreshness } from "@/components/GuideFreshness";
import type { GlutenTerm } from "@/lib/gluten-reference";
import { holidayRecipesForTerm } from "@/lib/holiday-recipes";

/**
 * Public, server-rendered SEO page: "Is <ingredient> gluten-free?"
 * Unknown slugs 404 at the route instead of a cached HTTP 200.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = new Set(GLUTEN_TERMS.map((t) => slugify(t.term)));
  return [...slugs].map((slug) => ({ slug }));
}

function find(slug: string) {
  return GLUTEN_TERMS.find((t) => slugify(t.term) === slug);
}

const ANSWER: Record<string, string> = {
  contains: "No — it contains gluten.",
  risky: "Sometimes — it depends on the brand, so verify the label.",
  "usually-safe": "Usually — but check the label to be sure.",
  safe: "Yes — it's gluten-free.",
};

const CLOSE_AVOIDANCE: Record<string, string> = {
  contains: "No. If you avoid gluten for celiac or sensitivity, skip it entirely.",
  risky:
    "Only when the label confirms a gluten-free source or the product is certified gluten-free.",
  "usually-safe":
    "Usually, but read the label every time, since some brands use a gluten source or share equipment.",
  safe: "Yes, on its own. Cross-contact during processing is the main variable, so certified gluten-free products are the clearer pick.",
};

const PUBLIC_STATUS_LABEL: Record<string, string> = {
  contains: "Contains gluten",
  risky: "Risky — verify",
  "usually-safe": "Usually gluten-free",
  safe: "Gluten-free",
};

function faqsFor(t: GlutenTerm) {
  const name = titleCaseIngredient(t.term);
  const faqs = [
    { q: `Is ${name} gluten-free?`, a: `${ANSWER[t.status]} ${t.note}` },
    { q: `Is ${name} gluten-free if you avoid traces?`, a: CLOSE_AVOIDANCE[t.status] },
  ];
  if (t.aliases && t.aliases.length > 0) {
    faqs.push({
      q: `What else is ${name} called on labels?`,
      a: `Look for: ${t.aliases.join(", ")}.`,
    });
  }
  return faqs;
}

function descriptionFor(t: GlutenTerm): string {
  const combined = metaDescription(`${ANSWER[t.status]} ${t.note}`);
  const note = metaDescription(t.note);
  if (note.length > combined.length) return note;
  return combined || ANSWER[t.status];
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const t = find(params.slug);
  if (!t) return {};
  const url = `${SITE}/gf/${params.slug}`;
  const title = questionTitle(titleCaseIngredient(t.term));
  const description = descriptionFor(t);
  return {
    title,
    description,
    alternates: { canonical: url },
    ...socialMeta(title, description, url),
  };
}

export default function GfTermPage({ params }: { params: { slug: string } }) {
  const t = find(params.slug);
  if (!t) notFound();
  const meta = STATUS_META[t.status];
  const displayName = titleCaseIngredient(t.term);

  const related = GLUTEN_TERMS.filter(
    (o) => o.status === t.status && o.term !== t.term
  ).slice(0, 6);
  const holiday = holidayRecipesForTerm(t.term).slice(0, 6);
  const faqs = faqsFor(t);
  const description = descriptionFor(t);
  const path = `/gf/${params.slug}`;
  const ld = [
    breadcrumbLd([
      { name: "Ingredient guide", path: "/gf" },
      { name: displayName, path },
    ]),
    articleLd({
      headline: `Is ${displayName} gluten-free?`,
      description,
      path,
      dateModified: t.verified,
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
        <Link href="/gf" className="hover:underline">Gluten-free ingredient guide</Link>
      </p>
      <h1 className="font-display mt-1 text-3xl font-semibold text-grain-900">
        Is {displayName} gluten-free?
      </h1>
      <div className="mt-4 flex items-center gap-2">
        <span className={`inline-block h-3 w-3 rounded-full ${meta.dot}`} />
        <span className={`chip ${meta.chip}`}>{PUBLIC_STATUS_LABEL[t.status] ?? meta.label}</span>
      </div>
      <p className="mt-4 text-lg font-semibold text-grain-900">{ANSWER[t.status]}</p>
      <p className="mt-2 leading-relaxed text-gray-700">{t.note}</p>
      <GuideFreshness verified={t.verified} sources={t.sources} />

      <GuideCta
        placement="top"
        pageType="gf"
        slug={params.slug}
        text={`Standing in the aisle? Photograph the label and Sift flags hidden gluten in ${displayName} — tuned to how strict you need to be.`}
      />
      {t.aliases && t.aliases.length > 0 && (
        <p className="mt-3 text-sm text-gray-500">
          Also appears on labels as: {t.aliases.join(", ")}.
        </p>
      )}

      <h2 className="font-display mt-8 text-xl font-semibold text-grain-900">
        Is {displayName} gluten-free if you avoid traces?
      </h2>
      <p className="mt-2 leading-relaxed text-gray-700">{CLOSE_AVOIDANCE[t.status]}</p>

      {holiday.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-xl font-semibold text-grain-900">
            Gluten-free holiday recipes
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            Where {displayName} shows up in Christmas cooking, and what to use instead.
          </p>
          <ul className="mt-2 space-y-1">
            {holiday.map((r) => (
              <li key={r.slug}>
                <Link href={`/holiday/${r.slug}`} className="font-semibold text-leaf-700 underline">
                  {r.h1}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm">
            <Link href="/holiday" className="font-semibold text-leaf-700 underline">
              All gluten-free holiday recipes
            </Link>
          </p>
        </section>
      )}

      <GuideCta
        pageType="gf"
        slug={params.slug}
        text="Standing in the aisle? Photograph the ingredient list and Sift flags hidden gluten in seconds — tuned to how strict you need to be."
      />

      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400">Related</h2>
          <ul className="mt-2 space-y-1">
            {related.map((o) => (
              <li key={o.term}>
                <Link href={`/gf/${slugify(o.term)}`} className="font-semibold text-leaf-700 underline">
                  Is {titleCaseIngredient(o.term)} gluten-free?
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-8 text-xs leading-relaxed text-gray-400">
        General guidance, not medical advice. Formulations change — always
        confirm with the current label. <Link href="/gf" className="underline">All ingredient guides</Link>
      </p>
    </main>
  );
}
