/** Shared helpers for the public SEO guide pages (server-side). */

import type { Metadata } from "next";
import type { GFProfile } from "./types";

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const SITE = "https://eatsift.app";

export const DOWNLOAD_PATH = "/download?utm_source=seo&utm_medium=guide";

const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Sift — Gluten-free, made easy. Recipes, restaurants, and label checks.",
};

/** Open Graph and Twitter titles (and descriptions) kept identical. */
export function socialMeta(
  title: string,
  description: string,
  url: string,
  type: "website" | "article" = "article",
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title,
      description,
      url,
      siteName: "Sift",
      type,
      // Setting openGraph on a page replaces the root image, so point at the
      // generated 1200×630 share card explicitly.
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

const TITLE_SMALL_WORDS = new Set([
  "a",
  "an",
  "and",
  "as",
  "at",
  "but",
  "by",
  "for",
  "in",
  "of",
  "on",
  "or",
  "the",
  "to",
  "vs",
]);

/**
 * Title-case an ingredient or label term for SERP titles and H1s.
 * "Oat milk" → "Oat Milk". Slugs stay unchanged because slugify lowercases.
 */
export function titleCaseIngredient(name: string): string {
  const parts = name.split(/(\s+|\/|&|\(|\)|,)/);
  let wordIndex = 0;
  return parts
    .map((part) => {
      if (!part || /^(\s+|\/|&|\(|\)|,)$/.test(part)) return part;
      const titled = part.replace(/[A-Za-z0-9']+/g, (word) => {
        const isFirst = wordIndex === 0;
        wordIndex += 1;
        if (word === word.toUpperCase() && /[A-Z]/.test(word) && word.length <= 4) {
          return word;
        }
        const lower = word.toLowerCase();
        if (!isFirst && TITLE_SMALL_WORDS.has(lower)) return lower;
        return lower.charAt(0).toUpperCase() + lower.slice(1);
      });
      return titled;
    })
    .join("");
}

/**
 * SERP title. Keeps "Is {name} Gluten-Free?" at the front and stays within
 * about 60 characters, adding "| Sift" only when it still fits.
 */
export function questionTitle(name: string): string {
  const branded = `Is ${name} Gluten-Free? | Sift`;
  if (branded.length <= 60) return branded;
  const plain = `Is ${name} Gluten-Free?`;
  if (plain.length <= 60) return plain;
  const prefix = "Is ";
  const suffix = " Gluten-Free?";
  const room = 60 - prefix.length - suffix.length;
  const cut = name.slice(0, room).replace(/\s+\S*$/, "").trim();
  return `${prefix}${cut || name.slice(0, room)}${suffix}`;
}

/**
 * Meta description made of complete sentences, at most `max` characters.
 * Never ends on a cut-off ellipsis. Returns "" when nothing complete fits.
 */
export function metaDescription(text: string, max = 155): string {
  let t = text.replace(/\s+/g, " ").trim();
  if (!t) return "";
  if (!/[.!?]$/.test(t) && t.length + 1 <= max) t += ".";
  const parts = t.match(/[^.!?]+[.!?]+/g);
  if (!parts) return t.length <= max ? t : "";
  let out = "";
  for (const part of parts) {
    const sentence = part.trim();
    const next = out ? `${out} ${sentence}` : sentence;
    if (next.length <= max) out = next;
    else break;
  }
  return out;
}

/** Trim to <= max chars on a word boundary (for meta descriptions). */
export function clip(s: string, max = 155): string {
  const t = s.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const sp = cut.lastIndexOf(" ");
  return (sp > 60 ? cut.slice(0, sp) : cut).replace(/[,;:—–-]+$/, "") + "…";
}

/** JSON-LD helpers. */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE}${it.path}`,
    })),
  };
}

export function articleLd(opts: {
  headline: string;
  description: string;
  path: string;
  /** ISO date, included only when the page actually has one. */
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: `${SITE}${opts.path}`,
    author: { "@type": "Organization", name: "Sift" },
    publisher: { "@type": "Organization", name: "Sift" },
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** A strict celiac eater: no shared fryers, surfaces, traces or regular oats. */
export const STRICT_CELIAC: GFProfile = {
  reason: "celiac",
  strictness: "strict",
  crossContamination: {
    sharedFryer: false,
    sharedSurfaces: false,
    mayContainTraces: false,
    regularOats: false,
  },
  otherAvoidances: [],
  createdAt: 0,
};
