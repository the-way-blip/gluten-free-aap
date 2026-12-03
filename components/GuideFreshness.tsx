import type { GuideSource } from "@/lib/types";

/** "December 3, 2026" from a YYYY-MM-DD date, without shifting the calendar day. */
function formatVerified(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/**
 * Last-verified date and official sources. Renders nothing unless the page
 * data actually has one of them — we don't invent a date or a link.
 */
export function GuideFreshness({
  verified,
  sources,
}: {
  verified?: string;
  sources?: GuideSource[];
}) {
  const links = sources?.filter((s) => s.url && s.label) ?? [];
  if (!verified && links.length === 0) return null;
  return (
    <p className="mt-3 text-sm leading-relaxed text-gray-500">
      {verified && <span>Last verified {formatVerified(verified)}. </span>}
      {links.length > 0 && (
        <>
          Sources:{" "}
          {links.map((s, i) => (
            <span key={s.url}>
              {i > 0 && "; "}
              <a
                href={s.url}
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.label}
              </a>
            </span>
          ))}
          .
        </>
      )}
    </p>
  );
}
