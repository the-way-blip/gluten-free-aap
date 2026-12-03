"use client";

import { useSearchParams } from "next/navigation";

/**
 * Extra line for Meta ad traffic (/holiday?utm_source=meta).
 * The page, title, and canonical URL stay the same.
 */
export function HolidayAdBanner() {
  const source = useSearchParams().get("utm_source")?.toLowerCase();
  if (source !== "meta") return null;
  return (
    <p className="mb-4 rounded-2xl bg-clay-100 px-4 py-3 text-sm font-semibold leading-snug text-clay-800">
      That Christmas dessert can be gluten-free. Start the 7-day Premium trial
      and hand Sift the family recipe.
    </p>
  );
}
