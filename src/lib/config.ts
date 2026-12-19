/**
 * App-wide constants. Bump CURRENT_CYCLE once a year.
 *
 * Anything in the database whose cycleYear !== CURRENT_CYCLE is presented as
 * a prior-cycle prompt, never as current.
 */
export const CURRENT_CYCLE = "2026-2027";

/** The cycle after CURRENT_CYCLE, e.g. "2027-2028". Derived, never hand-set. */
export const NEXT_CYCLE = CURRENT_CYCLE.split("-")
  .map((y) => Number(y) + 1)
  .join("-");

/**
 * Prompts from cycles older than this are hidden on /prompts unless the
 * visitor asks for them. Schools rewrite secondaries often enough that text
 * this old is more noise than head start. School pages still show everything,
 * since someone on a school's page asked about that school specifically.
 */
export const OLDEST_DEFAULT_CYCLE = "2023-2024";

export const SITE_NAME = "MD Atlas";

/** Where people write in: corrections, deletion requests, questions. */
export const CONTACT_EMAIL = "mdatlas.help@gmail.com";

export const SITE_TAGLINE =
  "Your med school application, in one place.";

/**
 * Canonical origin, used for sitemap and robots. Set NEXT_PUBLIC_SITE_URL in
 * production; Vercel sets VERCEL_PROJECT_PRODUCTION_URL automatically.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/**
 * The address search engines and shared links should use. This is separate
 * from SITE_URL on purpose: SITE_URL also drives the Google sign-in and Stripe
 * redirects, which stay on the vercel.app host until atlas.medmapped.com is
 * registered as an OAuth redirect URI. Without this, the sitemap and social
 * previews pointed Google at the vercel.app copy of every page.
 */
export const PUBLIC_URL =
  process.env.NEXT_PUBLIC_PUBLIC_URL ?? "https://atlas.medmapped.com";

/** Hosts that serve the same pages but must stay out of search results. */
export const NOINDEX_HOSTS = ["premed-project-vert.vercel.app"];

/**
 * MD Atlas is the app half of Med Mapped (medmapped.com), Dylan's blog
 * about the road to med school. The header, footer and homepage link there,
 * and the homepage pulls the newest posts from its RSS feed.
 */
export const MED_MAPPED = {
  name: "Med Mapped",
  url: "https://medmapped.com",
  feed: "https://medmapped.com/feed.xml",
  tagline: "The road to med school, mapped out by a first-year med student",
};

/**
 * The offline spreadsheet version of the tracker, sold in the Med Mapped
 * Etsy shop. Linked from the footer and the bottom of /pricing only: it is
 * an alternative for people who want a file, not something to advertise on
 * every page. Change the price here if the listing's price changes.
 */
export const ETSY_TRACKER = {
  url: "https://www.etsy.com/listing/4598156444",
  shopUrl: "https://www.etsy.com/shop/MedMapped",
  price: "$14",
};

/**
 * Cookie-free page-view counter shared with the Med Mapped blog, logged to
 * Dylan's Supabase project. The key is Supabase's public publishable key:
 * row-level security lets it insert rows and nothing else, so it is safe in
 * the browser (schema in the blog repo's tools/traffic.sql). Leave url empty
 * to turn counting off. What a row holds is spelled out on /privacy; change
 * that page first if the fields change.
 */
export const PAGE_VIEWS = {
  url: "https://cxatqnuqlppmlovmwthu.supabase.co",
  key: "sb_publishable_AokVONzSC50geLK1_4NZpw_8DJtCsZq",
};
