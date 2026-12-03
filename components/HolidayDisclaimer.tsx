import Link from "next/link";

/** Same caution the other public guides use, pointed at the medical disclaimer. */
export function HolidayDisclaimer() {
  return (
    <p className="mt-8 text-xs leading-relaxed text-gray-400">
      These recipes are written to leave out gluten ingredients. They are
      guidance, not a guarantee, and not medical advice. Packaged foods change,
      and a shared holiday kitchen can put gluten back in. Read the current
      label, and talk with a clinician or dietitian about your own needs.{" "}
      <Link href="/legal/disclaimer" className="underline">
        Medical disclaimer
      </Link>
    </p>
  );
}
