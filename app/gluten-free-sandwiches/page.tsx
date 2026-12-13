import type { Metadata } from "next";
import { CuisineHub } from "@/components/CuisineHub";
import { findCuisineHub } from "@/lib/cuisine-hubs";
import { socialMeta, SITE } from "@/lib/seo";

const hub = findCuisineHub("gluten-free-sandwiches")!;

export const metadata: Metadata = {
  title: hub.title,
  description: hub.description,
  alternates: { canonical: `/${hub.slug}` },
  ...socialMeta(hub.title, hub.description, `${SITE}/${hub.slug}`, "website"),
};

export default function Page() {
  return <CuisineHub hub={hub} />;
}
