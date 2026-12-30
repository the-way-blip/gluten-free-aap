import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RecipeHub } from "@/components/RecipeHub";
import { findRecipeHub } from "@/lib/recipe-hubs";
import { socialMeta, SITE } from "@/lib/seo";

const hub = findRecipeHub("gluten-free-mediterranean-recipes");

export const metadata: Metadata = hub
  ? {
      title: hub.title,
      description: hub.description,
      alternates: { canonical: `/${hub.slug}` },
      ...socialMeta(hub.title, hub.description, `${SITE}/${hub.slug}`, "website"),
    }
  : {};

export default function Page() {
  if (!hub) notFound();
  return <RecipeHub hub={hub} />;
}
