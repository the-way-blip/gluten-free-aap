import { Capacitor } from "@capacitor/core";

const WINS_KEY = "sift.reviewWins";
const ASKED_KEY = "sift.reviewAskedAt";
const LAUNCHES_KEY = "sift.reviewLaunches";
const SESSION_KEY = "sift.reviewSession";

/** Positive moments (a conversion, a saved recipe, a saved safe spot) before we ask. */
const WINS_BEFORE_ASK = 3;
const NINETY_DAYS = 90 * 24 * 60 * 60 * 1000;

function isIosApp(): boolean {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === "ios";
}

/**
 * Count one cold start of the native app. Idempotent for the webview session,
 * so client navigations don't look like new launches. No-op on the web.
 */
export function noteNativeLaunch(): void {
  try {
    if (!isIosApp()) return;
    if (window.sessionStorage.getItem(SESSION_KEY) === "1") return;
    window.sessionStorage.setItem(SESSION_KEY, "1");
    const n = Number(window.localStorage.getItem(LAUNCHES_KEY) || "0") + 1;
    window.localStorage.setItem(LAUNCHES_KEY, String(n));
  } catch {
    /* private mode or a torn-down webview — skip quietly */
  }
}

/**
 * Ask for an App Store rating after a positive moment: a finished recipe
 * conversion, a saved recipe, or a saved safe restaurant.
 *
 * Only on the native iOS app (no-op on web). Waits for a few wins, never asks
 * on the first launch, and at most once every ~90 days. iOS may still decline
 * to show the sheet. Never throws.
 */
export async function maybeAskReview(): Promise<void> {
  try {
    if (!isIosApp()) return;
    if (!Capacitor.isPluginAvailable("SiftIap")) return;

    noteNativeLaunch();

    const last = Number(window.localStorage.getItem(ASKED_KEY) || "0");
    if (last && Date.now() - last < NINETY_DAYS) return;

    const wins = Number(window.localStorage.getItem(WINS_KEY) || "0") + 1;
    window.localStorage.setItem(WINS_KEY, String(wins));

    const launches = Number(window.localStorage.getItem(LAUNCHES_KEY) || "0");
    // First launch is 1. Wins still count, but the sheet waits for a later visit.
    if (launches < 2) return;
    if (wins < WINS_BEFORE_ASK) return;

    window.localStorage.setItem(ASKED_KEY, String(Date.now()));
    const { SiftIap } = await import("sift-iap");
    await SiftIap.requestReview();
  } catch {
    /* never interrupt the user over a rating */
  }
}
