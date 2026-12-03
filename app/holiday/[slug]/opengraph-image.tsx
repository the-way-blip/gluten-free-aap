import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { HOLIDAY_RECIPES, findHolidayRecipe } from "@/lib/holiday-recipes";

export const alt = "Gluten-free holiday recipe from Sift";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return HOLIDAY_RECIPES.map((r) => ({ slug: r.slug }));
}

export const dynamicParams = false;

export default function Image({ params }: { params: { slug: string } }) {
  const recipe = findHolidayRecipe(params.slug);
  if (!recipe) notFound();
  const title = recipe.h1;
  const fontSize = title.length > 36 ? 58 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#f7f1e6",
        }}
      >
        <div style={{ height: 18, width: "100%", backgroundColor: "#c06a42" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flexGrow: 1,
            padding: "64px 72px 72px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 22,
                letterSpacing: 3,
                color: "#266c44",
                fontWeight: 700,
              }}
            >
              SIFT · GLUTEN-FREE HOLIDAYS
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 28,
                fontSize,
                lineHeight: 1.08,
                color: "#583a25",
                fontWeight: 700,
                maxWidth: 1000,
              }}
            >
              {title}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#80552c" }}>
            Where gluten hides, the swaps, and a full recipe.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
