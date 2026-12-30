/** Canonical App Store listing. Apple app id 6775724538. */

export const APP_STORE_ID = "6775724538";

export const APP_STORE_URL =
  "https://apps.apple.com/us/app/sift-gluten-free-made-easy/id6775724538";

/** Apple campaign tokens are limited to 40 characters. */
const TOKEN_MAX = 40;

function campaignToken(value: string): string {
  const clean = value
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return (clean || "sift").slice(0, TOKEN_MAX);
}

/**
 * Apple's `pt` is the numeric provider token for the developer account (App Store
 * Connect > App Analytics > Campaigns > campaign link generator), not a page type.
 * Set NEXT_PUBLIC_APPLE_PROVIDER_TOKEN in Vercel. Without it, links carry only `ct`.
 */
export const APPLE_PROVIDER_TOKEN = (process.env.NEXT_PUBLIC_APPLE_PROVIDER_TOKEN || "").replace(/\D/g, "");

/**
 * App Store link with Apple campaign parameters.
 * `ct` is "<pageType>-<slug>" (max 40 chars) so App Analytics can tell pages apart.
 * `mt=8` marks an iOS app. The listing still opens if Apple ignores a token.
 */
export function appStoreCampaignUrl(pageType: string, slug?: string): string {
  const url = new URL(APP_STORE_URL);
  if (APPLE_PROVIDER_TOKEN) url.searchParams.set("pt", APPLE_PROVIDER_TOKEN);
  const ct = slug && slug !== pageType ? `${pageType}-${slug}` : pageType;
  url.searchParams.set("ct", campaignToken(ct));
  url.searchParams.set("mt", "8");
  return url.toString();
}
