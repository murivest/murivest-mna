/** Structured-data builders. One @graph per page, stable @id values, and
 *  every property matches text a visitor can see on the page. */
import { CTA, LEGAL_NAME, POSITIONING } from "./site";
import type { FaqItem } from "../content/home-faqs";
import { STEPS } from "../content/steps";

type Json = Record<string, unknown>;

/** Set NEXT_PUBLIC_SITE_URL in the environment. If lib/site.ts already
 *  exports a site URL, import it here and delete this line. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(/\/+$/, "");

/** Update when a page's substance changes. Feeds dateModified. */
export const LAST_REVIEWED = "2026-12-20";

/** The entity definition. Use these words everywhere: schema, llms.txt,
 *  the /why-murivest page, LinkedIn and directory listings. */
export const DEFINITION =
  "Murivest M&A Co. Ltd is an M&A boutique that runs control transactions: mergers and acquisitions, leveraged and management buy-outs, divestitures and spin-offs, joint ventures, and public-private partnerships. It runs the transaction from strategy through closing.";

/** Verified profiles (LinkedIn company page and similar). Leave empty until live. */
export const SAME_AS: string[] = [];

export const abs = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

export const ID = {
  org: `${SITE_URL}/#organization`,
  site: `${SITE_URL}/#website`,
} as const;

export interface ServiceDef {
  slug: string;
  name: string;
  serviceType: string;
  description: string;
}

export const SERVICES: ServiceDef[] = [
  {
    slug: "sell-side-and-buy-side-ma",
    name: "Sell-side and buy-side M&A",
    serviceType: "Mergers and acquisitions",
    description:
      "Preparation, positioning, counterparty identification, valuation range, negotiation and closing, for sellers and buyers.",
  },
  {
    slug: "buy-outs",
    name: "Buy-outs (MBO and LBO)",
    serviceType: "Management and leveraged buy-outs",
    description:
      "Structure, funding-party coordination with the client's finance team, and the negotiation around both.",
  },
  {
    slug: "divestitures-and-spin-offs",
    name: "Divestitures and spin-offs",
    serviceType: "Divestitures and carve-outs",
    description:
      "Carve-outs of divisions, subsidiaries and non-core assets: separation mechanics, transition arrangements and disclosure sequencing.",
  },
  {
    slug: "joint-ventures",
    name: "Joint ventures",
    serviceType: "Joint venture structuring",
    description: "Partner selection, contribution schedules, governance, deadlock provisions and exit.",
  },
  {
    slug: "public-private-partnerships",
    name: "Public-private partnerships",
    serviceType: "Public-private partnership structuring",
    description: "Structure, risk allocation, procurement pathway and concession negotiation.",
  },
  {
    slug: "transaction-support",
    name: "Transaction support",
    serviceType: "Valuation and due diligence coordination",
    description:
      "Valuation analysis, due diligence coordination, negotiation-grade financial models and integration planning.",
  },
];

const serviceId = (slug: string) => `${abs("/what-we-do")}#${slug}`;

export function organizationNode(): Json {
  const node: Json = {
    "@type": "Organization",
    "@id": ID.org,
    name: LEGAL_NAME,
    legalName: LEGAL_NAME,
    url: SITE_URL,
    slogan: POSITIONING,
    description: DEFINITION,
    knowsAbout: [
      "Mergers and acquisitions",
      "Sell-side M&A",
      "Buy-side M&A",
      "Cross-border M&A in Africa",
      "Management buy-outs",
      "Leveraged buy-outs",
      "Divestitures and spin-offs",
      "Joint venture structuring",
      "Public-private partnerships",
      "Regulatory capital thresholds",
      "Merger control and regulatory clearance",
      "Due diligence coordination",
      "Valuation analysis",
    ],
    areaServed: [{ "@type": "Continent", name: "Africa" }],
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Boards and shareholders of large corporates, licensed institutions and cross-border groups",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "new mandates",
      url: abs(CTA.href),
      availableLanguage: "English",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "M&A services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@id": serviceId(s.slug) },
      })),
    },
  };
  if (SAME_AS.length > 0) node.sameAs = SAME_AS;
  return node;
}

export function webSiteNode(): Json {
  return {
    "@type": "WebSite",
    "@id": ID.site,
    url: SITE_URL,
    name: LEGAL_NAME,
    publisher: { "@id": ID.org },
    inLanguage: "en",
  };
}

export function serviceNodes(): Json[] {
  return SERVICES.map((s) => ({
    "@type": "Service",
    "@id": serviceId(s.slug),
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    provider: { "@id": ID.org },
    areaServed: { "@type": "Continent", name: "Africa" },
    url: serviceId(s.slug),
  }));
}

export type PageType = "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";

export function breadcrumbNode(path: string, trail: Array<[string, string]>): Json {
  const items: Array<[string, string]> = [["Home", "/"], ...trail];
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(path)}#breadcrumb`,
    itemListElement: items.map(([name, p], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: abs(p),
    })),
  };
}

export function webPageNode(o: {
  path: string;
  name: string;
  description: string;
  type?: PageType;
  hasBreadcrumb?: boolean;
  speakable?: string[];
}): Json {
  const node: Json = {
    "@type": o.type ?? "WebPage",
    "@id": `${abs(o.path)}#webpage`,
    url: abs(o.path),
    name: o.name,
    description: o.description,
    inLanguage: "en",
    isPartOf: { "@id": ID.site },
    about: { "@id": ID.org },
    dateModified: LAST_REVIEWED,
  };
  if (o.hasBreadcrumb) node.breadcrumb = { "@id": `${abs(o.path)}#breadcrumb` };
  if (o.speakable && o.speakable.length > 0) {
    node.speakable = { "@type": "SpeakableSpecification", cssSelector: o.speakable };
  }
  return node;
}

export function faqNode(path: string, items: FaqItem[]): Json {
  return {
    "@type": "FAQPage",
    "@id": `${abs(path)}#faq`,
    isPartOf: { "@id": `${abs(path)}#webpage` },
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function howToNode(): Json {
  return {
    "@type": "HowTo",
    "@id": `${abs("/process")}#howto`,
    name: `How a ${LEGAL_NAME} mandate runs`,
    description: "Six steps from diagnosis to completion, each ending in a board decision.",
    step: STEPS.map((s) => ({
      "@type": "HowToStep",
      position: Number(s.num),
      name: s.name,
      text: s.goal,
      url: `${abs("/process")}#step-${s.num}`,
    })),
  };
}

export interface PageGraphOptions {
  path: string;
  name: string;
  description: string;
  type?: PageType;
  trail?: Array<[string, string]>;
  faqs?: FaqItem[];
  howTo?: boolean;
  withServices?: boolean;
  speakable?: string[];
  extra?: Json[];
}

/** Build the whole @graph for a page. Use on every page; do not also
 *  render Organization or WebSite JSON-LD from the layout. */
export function pageGraph(o: PageGraphOptions): Json {
  const trail = o.trail ?? [];
  const hasBreadcrumb = trail.length > 0;
  const graph: Json[] = [
    organizationNode(),
    webSiteNode(),
    ...(o.withServices ? serviceNodes() : []),
    webPageNode({
      path: o.path,
      name: o.name,
      description: o.description,
      type: o.type,
      hasBreadcrumb,
      speakable: o.speakable,
    }),
  ];
  if (hasBreadcrumb) graph.push(breadcrumbNode(o.path, trail));
  if (o.faqs && o.faqs.length > 0) graph.push(faqNode(o.path, o.faqs));
  if (o.howTo) graph.push(howToNode());
  if (o.extra) graph.push(...o.extra);
  return { "@context": "https://schema.org", "@graph": graph };
}