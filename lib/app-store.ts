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
 * App Store link with Apple campaign parameters.
 * `pt` is the page type (holiday, eat, gf, home, …) and `ct` is the slug.
 * `mt=8` marks an iOS app. The listing still opens if Apple ignores a token.
 */
export function appStoreCampaignUrl(pageType: string, slug?: string): string {
  const url = new URL(APP_STORE_URL);
  url.searchParams.set("pt", campaignToken(pageType));
  url.searchParams.set("ct", campaignToken(slug || pageType));
  url.searchParams.set("mt", "8");
  return url.toString();
}
