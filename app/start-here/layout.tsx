import type { Metadata } from "next";

const title = "Start Here: Your First Week Gluten-Free | Sift";
const description =
  "A calm, step-by-step first-week guide for eating gluten-free — what to clear out, what to buy, and how to eat out with less stress.";

// In-app screen (client-rendered, personalized). Kept out of search so the
// public guides (/eat, /gf) and the homepage are what Google indexes.
export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  openGraph: {
    title,
    description,
    siteName: "Sift",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sift — Gluten-free, made easy. Recipes, restaurants, and label checks.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
