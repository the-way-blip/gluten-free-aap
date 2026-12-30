"use client";

import { AppStoreBadge } from "@/components/AppStoreBadge";
import { trackCustom, trackPixel } from "@/components/MetaPixel";
import { appStoreCampaignUrl } from "@/lib/app-store";

const BUTTON =
  "Turn your family recipe gluten-free – try Sift free for 7 days";

/** Custom pixel event for holiday App Store clicks, including ad UTMs. */
export function trackHolidayTrial(slug: string) {
  let utmSource: string | undefined;
  try {
    utmSource = new URLSearchParams(window.location.search).get("utm_source") || undefined;
  } catch {
    /* ignore */
  }
  trackCustom("HolidayTrialClick", {
    content_name: slug,
    page_type: "holiday",
    ...(utmSource ? { utm_source: utmSource } : {}),
  });
}

/**
 * App Store trial CTA for the holiday pages.
 * `ct` is "holiday-<slug>" (and `pt` is the Apple provider token when set). Lead plus a custom pixel event.
 */
export function HolidayCta({
  slug,
  tone = "card",
}: {
  slug: string;
  tone?: "card" | "hero" | "compact";
}) {
  const href = appStoreCampaignUrl("holiday", slug);
  const onTrial = () => trackHolidayTrial(slug);
  const onText = () => {
    trackPixel("Lead");
    onTrial();
  };

  if (tone === "compact") {
    return (
      <p className="mt-4 text-sm leading-snug">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onText}
          className="font-semibold text-leaf-700 underline"
        >
          {BUTTON}
        </a>
      </p>
    );
  }

  if (tone === "hero") {
    return (
      <div className="mt-5">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onText}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-white px-4 py-3 text-center text-sm font-bold leading-snug text-leaf-800 shadow-soft"
        >
          {BUTTON}
        </a>
        <div className="mt-4">
          <AppStoreBadge height={48} pageType="holiday" slug={slug} onLead={onTrial} />
        </div>
        <p className="mt-3 text-xs text-leaf-50">
          Premium is $4.99 a month or $39 a year after the 7-day trial.
        </p>
      </div>
    );
  }

  return (
    <div className="card mt-8 p-5 text-center">
      <p className="font-semibold text-grain-900">
        Sift can do this for any family recipe, not only the one on this page.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        Paste a link, a photo of a recipe card, or the version your family actually makes.
      </p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onText}
        className="btn-primary mt-4 whitespace-normal text-center leading-snug"
      >
        {BUTTON}
      </a>
      <div className="mt-4 flex justify-center">
        <AppStoreBadge height={44} pageType="holiday" slug={slug} onLead={onTrial} />
      </div>
      <p className="mt-3 text-xs text-gray-500">
        Premium is $4.99 a month or $39 a year after the 7-day trial.
      </p>
    </div>
  );
}
