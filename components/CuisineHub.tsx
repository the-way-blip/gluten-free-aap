import Link from "next/link";
import { slugify, breadcrumbLd, faqLd } from "@/lib/seo";
import { GuideCta, JsonLd } from "@/components/GuideCta";
import {
  CUISINE_HUBS,
  rankedForHub,
  type CuisineHub as Hub,
} from "@/lib/cuisine-hubs";

function fryerNote(r: { fryer?: string; dedicatedFryer: boolean; hasGfMenu: boolean }) {
  const f =
    r.fryer === "unknown"
      ? "Fryer not confirmed"
      : r.fryer === "none"
        ? "No fryer"
        : r.dedicatedFryer
          ? "Dedicated fryer"
          : "Shared fryer";
  return `${f}${r.hasGfMenu ? " · Gluten-free menu" : ""}`;
}

/** Shared renderer for a cuisine hub (e.g. /gluten-free-mexican). */
export function CuisineHub({ hub }: { hub: Hub }) {
  const list = rankedForHub(hub);
  const top = list.filter((x) => x.grade === "A" || x.grade === "B");
  const others = CUISINE_HUBS.filter((h) => h.slug !== hub.slug);

  const faqs = [
    {
      q: `Which ${hub.label} chains rank highest for a strict gluten-free diet?`,
      a:
        top.length > 0
          ? `In Sift's grading, ${top.slice(0, 4).map((x) => x.r.name).join(", ")} rank highest for a highest-caution gluten-free diner. Kitchen practices vary by location, so tell staff you need gluten-free handling and confirm before ordering.`
          : `No ${hub.label} chain in Sift's data grades at the top for a highest-caution gluten-free diner — choose the highest-graded option below, ask about shared surfaces and fryers, and confirm at your location.`,
    },
    ...hub.faqs,
  ];

  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Restaurant guides", path: "/eat" },
            { name: hub.label, path: `/${hub.slug}` },
          ]),
          faqLd(faqs),
        ]}
      />
      <p className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
        <Link href="/eat" className="hover:underline">Gluten-free restaurant guides</Link>
      </p>
      <h1 className="font-display mt-1 text-3xl font-semibold text-grain-900">
        {hub.h1}
      </h1>
      <p className="mt-3 leading-relaxed text-gray-700">{hub.intro}</p>

      <GuideCta
        placement="top"
        pageType="cuisine"
        slug={hub.slug}
        text={`Sift grades every ${hub.label} spot for exactly how strict you need to be — restaurant guides graded to your comfort level.`}
      />

      {list.length > 0 ? (
        <ol className="mt-6 space-y-3">
          {list.map(({ r, grade }, i) => (
            <li key={r.id} className="card p-4">
              <div className="flex items-center justify-between gap-3">
                <Link href={`/eat/${slugify(r.name)}`} className="font-semibold text-leaf-700 underline">
                  {i + 1}. {r.name}
                </Link>
                <span className="chip shrink-0 bg-grain-100 text-grain-800">Comfort grade {grade}</span>
              </div>
              <p className="mt-1 text-sm text-gray-600">{r.summary}</p>
              <p className="mt-1 text-xs text-gray-500">{fryerNote(r)}</p>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-6 text-gray-600">
          No chains in this category yet — browse{" "}
          <Link href="/eat" className="text-leaf-700 underline">all restaurant guides</Link>.
        </p>
      )}

      <h2 className="font-display mt-8 text-xl font-semibold text-grain-900">FAQ</h2>
      <dl className="mt-3 space-y-4">
        {faqs.map((f) => (
          <div key={f.q}>
            <dt className="font-semibold text-grain-900">{f.q}</dt>
            <dd className="mt-1 text-gray-700">{f.a}</dd>
          </div>
        ))}
      </dl>

      <GuideCta
        pageType="cuisine"
        slug={hub.slug}
        text="Sift re-grades every restaurant for how careful you need to be."
      />

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
          More gluten-free dining guides
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/gluten-free-fast-food" className="chip bg-leaf-50 font-semibold text-leaf-700 hover:bg-leaf-100">
            Fast food
          </Link>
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
          <Link href="/eat" className="font-semibold text-leaf-700 underline">all restaurant guides</Link>{" "}
          ·{" "}
          <Link href="/gf" className="font-semibold text-leaf-700 underline">is it gluten-free?</Link>
        </p>
      </section>

      <p className="mt-8 text-xs leading-relaxed text-gray-400">
        Guidance, not medical advice. Menus and kitchen practices vary by location
        and change over time. Always confirm with staff.
      </p>
    </main>
  );
}
