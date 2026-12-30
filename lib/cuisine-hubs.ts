/**
 * Cuisine landing hubs (e.g. /gluten-free-mexican), the sibling pattern to
 * /gluten-free-fast-food. Each targets "gluten-free <cuisine>" search intent and
 * links to every matching restaurant guide, so it doubles as an internal-link
 * hub into the restaurant pages. Ranking uses the same highest-caution grading as
 * the rest of the /eat section.
 *
 * Each hub is a thin app/gluten-free-<slug>/page.tsx that renders <CuisineHub>.
 */

import { SEED_RESTAURANTS } from "@/lib/seed-restaurants";
import { gradeFor } from "@/lib/grading";
import { STRICT_CELIAC } from "@/lib/seo";
import type { Restaurant, Letter } from "@/lib/types";

export interface CuisineHub {
  /** URL slug, served at /gluten-free-<slug>. */
  slug: string;
  /** Short cuisine label, e.g. "Mexican". */
  label: string;
  /** <h1>. */
  h1: string;
  /** <title>. */
  title: string;
  /** Meta description. */
  description: string;
  /** Intro paragraph under the H1. */
  intro: string;
  /** Matches a restaurant's free-text `category`. */
  categoryPattern: RegExp;
  /** Two hand-written FAQs (a third is generated from the data). */
  faqs: { q: string; a: string }[];
}

export const CUISINE_HUBS: CuisineHub[] = [
  {
    slug: "gluten-free-mexican",
    label: "Mexican",
    h1: "Gluten-free Mexican food, ranked by comfort level",
    title: "Gluten-Free Mexican Food Ranked by Comfort Level | Sift",
    description:
      "Mexican chains ranked by comfort level: corn vs flour tortillas, shared fryers and seasoned meats, plus gluten-free options to ask about at each.",
    intro:
      "Mexican is one of the friendlier cuisines for a gluten-free diet — corn tortillas, rice, beans and grilled meats are naturally gluten-free. Cross-contact varies by kitchen: flour tortillas on a shared surface, fried shells and taco meat cut with a wheat-based filler. This ranks the chains the way Sift grades them for a highest-caution gluten-free diner.",
    categoryPattern: /mexican|tex-?mex|taco/i,
    faqs: [
      {
        q: "Are corn tortillas gluten-free at Mexican restaurants?",
        a: "Pure corn tortillas are gluten-free, but many kitchens warm them on the same surface as flour tortillas. Ask for them handled separately, and confirm the chips come from a dedicated fryer. Cross-contact varies by kitchen.",
      },
      {
        q: "Is the seasoned meat at Mexican chains gluten-free?",
        a: "Usually, but some taco meats and marinades use a wheat-based filler or seasoning blend. Grilled meats (carne asada, pollo, carnitas) are a simpler order — ask staff to check the seasoning.",
      },
    ],
  },
  {
    slug: "gluten-free-pizza",
    label: "Pizza",
    h1: "Gluten-free pizza, ranked by comfort level",
    title: "Gluten-Free Pizza Chains Ranked by Comfort Level | Sift",
    description:
      "Which pizza chains offer a certified gluten-free crust and which can't avoid shared-oven cross-contact — ranked by comfort level.",
    intro:
      "A gluten-free crust is only half the story. What matters is whether the chain preps the gluten-free pie on a clean surface and bakes it away from floured dough — many don't, and say so. This ranks pizza chains the way Sift grades them for a highest-caution gluten-free diner.",
    categoryPattern: /pizza/i,
    faqs: [
      {
        q: "Is gluten-free pizza a fit for a strict gluten-free diet?",
        a: "It depends on prep. A certified crust still needs a clean prep area and a barrier or separate oven. A gluten-free crust made on a floured counter is still a cross-contact risk — always ask how it's prepared.",
      },
      {
        q: "Which pizza chains have a certified gluten-free crust?",
        a: "Several national chains carry a pre-made certified crust, but preparation practices vary by location. Check each chain's guide below and confirm with your local store.",
      },
    ],
  },
  {
    slug: "gluten-free-burgers",
    label: "Burgers",
    h1: "Gluten-free burgers, ranked by comfort level",
    title: "Gluten-Free Burgers & Fast Burgers Ranked by Comfort Level | Sift",
    description:
      "Burger chains ranked by comfort level: gluten-free buns, lettuce wraps, and the shared-fryer problem that makes fries risky.",
    intro:
      "Almost any burger spot can serve a patty bunless or lettuce-wrapped, so the patty is rarely the problem. The deciding factors are whether there's a gluten-free bun and whether the fries come out of a shared fryer. This ranks burger chains the way Sift grades them for a highest-caution gluten-free diner.",
    categoryPattern: /burger/i,
    faqs: [
      {
        q: "Can I get a gluten-free burger bun?",
        a: "Some chains stock a gluten-free bun; most can serve any burger lettuce-wrapped (often called 'protein style') or in a bowl. Ask staff to change gloves and use a clean surface when they build it.",
      },
      {
        q: "Are the fries gluten-free at burger places?",
        a: "The potatoes usually are, but fries share a fryer with breaded items at many chains, which can add gluten. Fries from a dedicated fryer avoid that shared oil — the guides below note which chains qualify. Cross-contact varies by kitchen.",
      },
    ],
  },
  {
    slug: "gluten-free-italian",
    label: "Italian",
    h1: "Gluten-free Italian food, ranked by comfort level",
    title: "Gluten-Free Italian & Pasta Ranked by Comfort Level | Sift",
    description:
      "Italian chains ranked by comfort level: gluten-free pasta, shared pasta water, bread baskets and breaded dishes — and what to ask your server.",
    intro:
      "Italian is a harder cuisine when you eat gluten-free — pasta, bread and breading are everywhere — but several chains now offer gluten-free pasta. The catch is the water: pasta boiled in the same pot as regular pasta is re-contaminated. This ranks Italian chains the way Sift grades them for a highest-caution gluten-free diner.",
    categoryPattern: /italian|pasta|noodle/i,
    faqs: [
      {
        q: "Is gluten-free pasta at restaurants cooked separately?",
        a: "It needs a separate pot of fresh water. Shared pasta water carries enough gluten to contaminate an otherwise gluten-free noodle, so ask the kitchen to use a clean pot.",
      },
      {
        q: "What gluten-free options are typical at an Italian restaurant?",
        a: "Grilled proteins, salads without croutons, risotto (confirm no flour), and certified gluten-free pasta cooked separately. Skip the bread basket and anything breaded or floured.",
      },
    ],
  },
  {
    slug: "gluten-free-steakhouse",
    label: "Steakhouse",
    h1: "Gluten-free steakhouse dining, ranked by comfort level",
    title: "Gluten-Free Steakhouse Dining Ranked by Comfort Level | Sift",
    description:
      "Steakhouse chains ranked by comfort level: plain grilled steaks and baked potatoes are naturally gluten-free — watch marinades, seasoning and shared grills.",
    intro:
      "Steakhouses are often a simpler gluten-free outing: a plain grilled steak, a baked potato and steamed vegetables are naturally gluten-free. The watch-outs are seasoned or marinated cuts, flour-dusted items on a shared grill, and the bread basket. This ranks steakhouse chains the way Sift grades them for a highest-caution gluten-free diner.",
    categoryPattern: /steak/i,
    faqs: [
      {
        q: "Is steak gluten-free at a steakhouse?",
        a: "Plain grilled steak is, but some houses use a seasoning blend or marinade that contains gluten, and a shared grill can carry traces from floured items. Order it plain and tell staff you need gluten-free handling.",
      },
      {
        q: "What sides are gluten-free at a steakhouse?",
        a: "Baked potatoes, steamed or grilled vegetables, and plain rice are usually gluten-free. Skip anything breaded, battered, or finished with a flour-thickened sauce.",
      },
    ],
  },
  {
    slug: "gluten-free-asian",
    label: "Asian",
    h1: "Gluten-free Asian food, ranked by comfort level",
    title: "Gluten-Free Asian Food Ranked by Comfort Level | Sift",
    description:
      "Asian chains ranked by comfort level: soy sauce is the big hazard. See where to ask for tamari, skip tempura, and what to ask your server.",
    intro:
      "The defining hazard across Asian cuisines is soy sauce — it's brewed with wheat and turns up in marinades, sauces and dressings. Add tempura, breaded items and shared woks, and dining out takes care. This ranks Asian chains the way Sift grades them for a highest-caution gluten-free diner.",
    categoryPattern: /asian|chinese|japanese|hibachi|mongolian|noodle|thai|sushi/i,
    faqs: [
      {
        q: "Is soy sauce gluten-free?",
        a: "Standard soy sauce is brewed with wheat and is not gluten-free. Gluten-free tamari is the substitute — ask whether the kitchen can cook your dish with it, since the regular sauce is often already mixed into marinades.",
      },
      {
        q: "Is sushi gluten-free?",
        a: "Plain fish and rice are, but imitation crab, tempura, and many seasoned-rice and sauce preparations contain gluten. Order simple rolls or sashimi, bring or request tamari, and skip anything crunchy or tempura.",
      },
    ],
  },
  {
    slug: "gluten-free-sandwiches",
    label: "Sandwiches & Subs",
    h1: "Gluten-free sandwiches & subs, ranked by comfort level",
    title: "Gluten-Free Sandwiches & Subs Ranked by Comfort Level | Sift",
    description:
      "Sub and sandwich chains ranked by comfort level: gluten-free bread, bowl and salad options, and the crumb cross-contact to watch for.",
    intro:
      "Bread is the obvious problem, so sandwich shops come down to two things: whether they offer gluten-free bread or a bowl/salad option, and whether they change gloves and use a clean area to keep crumbs off it. This ranks sandwich and sub chains the way Sift grades them for a highest-caution gluten-free diner.",
    categoryPattern: /sub|sandwich|deli/i,
    faqs: [
      {
        q: "Can I get a gluten-free sub or sandwich?",
        a: "Some chains stock gluten-free bread; many offer the fillings as a bowl or salad instead. Either way, ask staff to change gloves and build it on a clean surface — crumbs from the regular bread are the main cross-contact risk.",
      },
      {
        q: "Is deli meat gluten-free?",
        a: "Most sliced deli meat is, but some use a wheat-based filler or flavoring, and shared slicers can carry traces. Ask about the brand and how it's sliced.",
      },
    ],
  },
  {
    slug: "gluten-free-chicken",
    label: "Chicken & Wings",
    h1: "Gluten-free chicken & wings, ranked by comfort level",
    title: "Gluten-Free Chicken & Wings Ranked by Comfort Level | Sift",
    description:
      "Chicken and wing chains ranked by comfort level: grilled vs breaded, shared fryers, and the flour-dredge and sauce traps on wings.",
    intro:
      "Grilled chicken is usually gluten-free; breaded and fried chicken is not. Wings are their own puzzle — a flour dredge, a shared fryer, and sauces thickened with gluten are all common. This ranks chicken and wing chains the way Sift grades them for a highest-caution gluten-free diner.",
    categoryPattern: /chicken|wings/i,
    faqs: [
      {
        q: "Are wings gluten-free?",
        a: "Naked (un-breaded) wings can be, but many chains toss wings in a flour dredge before frying or fry them in shared oil, and some sauces are thickened with gluten. Confirm no dredge, a dedicated fryer, and a gluten-free sauce.",
      },
      {
        q: "Is fried chicken ever gluten-free?",
        a: "Traditional fried chicken is breaded in wheat flour, so it is not. A few spots offer a gluten-free coating or dedicated fryer; otherwise choose grilled chicken and tell staff you need gluten-free handling.",
      },
    ],
  },
  {
    slug: "gluten-free-breakfast",
    label: "Breakfast & Cafés",
    h1: "Gluten-free breakfast & cafés, ranked by comfort level",
    title: "Gluten-Free Breakfast & Café Dining Ranked by Comfort Level | Sift",
    description:
      "Breakfast and café chains ranked by comfort level: eggs and bacon are often gluten-free, pancakes and shared griddles are not — plus what to order.",
    intro:
      "Eggs, bacon, fruit and plain potatoes are naturally gluten-free, but breakfast is full of traps: pancakes and pastries, a shared griddle, and pancake batter in the 'fluffy' eggs. At cafés, watch flavored syrups and anything near the baked goods. This ranks breakfast and café chains the way Sift grades them for a highest-caution gluten-free diner.",
    categoryPattern: /breakfast|brunch|diner|bakery|caf|coffee|donut|smoothie/i,
    faqs: [
      {
        q: "Are scrambled eggs gluten-free at restaurants?",
        a: "Plain eggs are, but some diners add pancake batter to their scrambled eggs for fluffiness, which adds gluten. Ask for eggs cooked plain, and request a clean pan rather than the shared griddle.",
      },
      {
        q: "Is coffee gluten-free?",
        a: "Plain brewed coffee and espresso are. The risks at cafés are flavored syrups and powders, and cross-contact from pastries handled with the same tongs or surfaces — ask for a clean prep when ordering food.",
      },
    ],
  },
];

export function findCuisineHub(slug: string): CuisineHub | undefined {
  return CUISINE_HUBS.find((h) => h.slug === slug);
}

const ORDER: Letter[] = ["A", "B", "C", "D", "F"];

export interface RankedRestaurant {
  r: Restaurant;
  grade: Letter;
}

/** Restaurants in a hub, graded for a highest-caution gluten-free diner, best grade first. */
export function rankedForHub(hub: CuisineHub): RankedRestaurant[] {
  return SEED_RESTAURANTS.filter((r) => hub.categoryPattern.test(r.category))
    .map((r) => ({ r, grade: gradeFor(r, STRICT_CELIAC).letter }))
    .sort(
      (a, b) =>
        ORDER.indexOf(a.grade) - ORDER.indexOf(b.grade) ||
        ORDER.indexOf(a.r.baseGrade) - ORDER.indexOf(b.r.baseGrade) ||
        a.r.name.localeCompare(b.r.name),
    );
}
