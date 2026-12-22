/** Site-wide constants. One legal entity, one name, everywhere.
 *  The brief is explicit: "Murivest M&A Co. Ltd" is used uniformly and is not
 *  interchanged with any other name or trading style. */

export const SITE = "https://murivest.com";

/** Registered company name — the wordmark, the schema legal name, everywhere. */
export const LEGAL_NAME = "Murivest M&A Co. Ltd";

/** Brand positioning line. */
export const POSITIONING = "Transactions, run properly.";

/** Supporting line. */
export const SUPPORTING = "We hold the process. You hold the outcome.";

/** Primary navigation: seven items, board-scannable in one pass. */
export const NAV: ReadonlyArray<readonly [string, string]> = [
  ["What We Do", "/what-we-do"],
  ["Sectors", "/sectors"],
  ["Market Intelligence", "/market-intelligence"],
  ["Capital Thresholds", "/capital-thresholds"],
  ["Process", "/process"],
  ["Insights", "/insights"],
  ["Why Murivest", "/why-murivest"],
];

/** The one confidential action the whole site drives toward. */
export const CTA = {
  label: "Request a diagnostic",
  full: "Request a confidential board diagnostic",
  href: "/contact",
} as const;

/** Secondary CTA: lands on the first-call section of the contact page. */
export const CTA_NDA = {
  label: "Speak with a partner under NDA",
  href: "/contact#first-call",
} as const;

/** Mobile menu overlay order: Home first, then nav, CTAs, then policy pages. */
export const MENU_LINKS: ReadonlyArray<readonly [string, string]> = [
  ["Home", "/"],
  ...NAV,
  [CTA.full, CTA.href],
  [CTA_NDA.label, CTA_NDA.href],
  ["Confidentiality, Conflicts & Scope", "/confidentiality"],
  ["Legal, Privacy & Terms", "/legal"],
];

/** Public research and intelligence routes used in navigation and schema. */
export const INTELLIGENCE_LINKS: ReadonlyArray<readonly [string, string]> = [
  ["Market Intelligence", "/market-intelligence"],
  ["Capital Threshold Monitor", "/capital-thresholds"],
  ["Insights & Research", "/insights"],
];

/** Rendered pixel dimensions of every image used on the site. */
export const IMG_DIMS: Record<string, [number, number]> = {
  "/images/hero-home.webp": [1344, 768],
  "/images/hero-services.webp": [1344, 768],
  "/images/hero-approach.webp": [1344, 768],
  "/images/hero-firm.webp": [1344, 768],
  "/images/hero-engage.webp": [1344, 768],
  "/images/hero-sectors.webp": [1344, 768],
  "/images/hero-insights.webp": [1344, 768],
  "/images/hero-research.webp": [1344, 768],
  "/images/hero-legal.webp": [1344, 768],
  "/images/mid-signing.webp": [1344, 768],
  "/images/mid-research.webp": [1344, 768],
  "/images/mid-skyline.webp": [1344, 768],
  "/images/mid-glass.webp": [1344, 768],
  "/images/mid-industry.webp": [1344, 768],
  "/images/mid-atrium.webp": [1344, 768],
  "/images/mid-term-sheets.webp": [1344, 768],
  "/images/mid-registry.webp": [1344, 768],
  "/images/sector-financial.webp": [1152, 864],
  "/images/sector-insurance.webp": [1152, 864],
  "/images/sector-healthcare.webp": [1152, 864],
  "/images/sector-agribusiness.webp": [1152, 864],
  "/images/sector-technology.webp": [1152, 864],
};

/** Fallback alt text per image. Pages may override with a page-specific alt. */
export const IMG_ALT: Record<string, string> = {
  "/images/hero-home.webp": "Contemporary institutional headquarters tower at dusk",
  "/images/hero-services.webp": "Transaction documents and reading glasses on a dark timber table",
  "/images/hero-approach.webp": "Two fountain pens and a signed agreement on a dark marble table",
  "/images/hero-firm.webp": "Executive boardroom with a long table and floor-to-ceiling windows",
  "/images/hero-engage.webp": "A quiet reception desk with a single lamp and a bound register",
  "/images/hero-sectors.webp": "Container port at dawn, cranes and stacked containers in geometric rows",
  "/images/hero-insights.webp": "Charts and a fountain pen on a dark desk under a bronze lamp",
  "/images/hero-research.webp": "Bound research papers beside a fountain pen on a dark library table",
  "/images/hero-legal.webp": "Bound documents and two fountain pens on a dark marble table",
  "/images/mid-signing.webp": "Hands at a signing table over an open agreement",
  "/images/mid-research.webp": "Open ledger pages with ruled columns and marginal annotations",
  "/images/mid-skyline.webp": "Institutional skyline in evening light, seen across water",
  "/images/mid-glass.webp": "Glass curtain-wall facade reflecting an overcast sky",
  "/images/mid-industry.webp": "Warehouse aisles with racked pallets receding into depth",
  "/images/mid-atrium.webp": "Bank atrium with a stone floor and a brass-railed staircase",
  "/images/mid-term-sheets.webp": "Stacked term sheets with a bronze paperweight on a dark desk",
  "/images/mid-registry.webp": "Leather-bound registry volumes on library shelving",
  "/images/sector-financial.webp": "Marble banking hall with tall columns and brass counters",
  "/images/sector-insurance.webp": "Actuarial printouts and a magnifying glass on a dark desk",
  "/images/sector-healthcare.webp": "Hospital corridor in soft light with a gurney parked to one side",
  "/images/sector-agribusiness.webp": "Grain silos and field rows at golden hour",
  "/images/sector-technology.webp": "Server aisle with status lights receding into depth",
};
