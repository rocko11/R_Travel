/** Canonical public origin, used for sitemap, canonical URLs and structured data. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://rtravel4u.com").replace(/\/$/, "");
export const BRAND = process.env.NEXT_PUBLIC_BRAND_NAME || "R Travel";

/** Public, indexable pages (no query-string or account pages). */
export const PUBLIC_PATHS = [
  "/", "/destinations", "/hotels", "/jets", "/tours", "/cars", "/cruises",
  "/planner", "/concierge", "/how-it-works", "/about", "/faq",
];
