import { appStoreCampaignUrl } from "@/lib/app-store";
import { DOWNLOAD_PATH } from "@/lib/seo";

/**
 * Download call-to-action used on public guide pages.
 * `placement="top"` is the prominent teaser near the start of the page.
 * When `pageType` is set, the button goes straight to the App Store with
 * campaign parameters (`pt` = Apple provider token, `ct` = "<pageType>-<slug>").
 */
export function GuideCta({
  text,
  pageType,
  slug,
  placement = "end",
}: {
  text: string;
  pageType?: string;
  slug?: string;
  placement?: "top" | "end";
}) {
  const href = pageType ? appStoreCampaignUrl(pageType, slug) : DOWNLOAD_PATH;
  const top = placement === "top";
  return (
    <div
      className={`card p-5 text-center ${
        top ? "mt-5 border-leaf-200 bg-leaf-50" : "mt-10"
      }`}
    >
      <p className={`font-semibold text-grain-900 ${top ? "text-lg leading-snug" : ""}`}>
        {text}
      </p>
      {top && (
        <p className="mt-1 text-sm text-leaf-800">
          Free on iPhone, with a 7-day Premium trial.
        </p>
      )}
      <a href={href} className="btn-primary mt-3 inline-flex">
        {top ? "Try free for 7 days" : "Get Sift free for iPhone"}
      </a>
    </div>
  );
}

/** Small JSON-LD script tag. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
