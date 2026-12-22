/** Metadata + JSON-LD helpers. Every page gets a unique title and description,
 *  a canonical URL, OpenGraph data, and the Organization schema sitewide. */
import type { Metadata } from "next";
import { SITE, LEGAL_NAME } from "./site";

export interface PageMetaInput {
  path: string;
  title: string;
  description: string;
  /** OpenGraph type, defaults to "website". */
  ogType?: "website" | "article";
  publishedTime?: string;
}

export function buildMetadata({ path, title, description, ogType = "website", publishedTime }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: SITE + path,
      siteName: LEGAL_NAME,
      type: ogType,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/** Organization JSON-LD: one legal name, used everywhere; no trading names. */
export const ORG: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: LEGAL_NAME,
  legalName: LEGAL_NAME,
  url: SITE + "/",
  slogan: "Transactions, run properly.",
  description:
    "Independent M&A boutique managing control transactions on the sell-side and buy-side: mergers and acquisitions, buy-outs, divestitures and spin-offs, joint ventures, public-private partnerships and transaction support. Research publisher of the Capital Threshold Monitor and Market Intelligence tracker. Senior-led, mandate-based, NDA-first, conflict-free.",
  knowsAbout: [
    "Sell-side M&A",
    "Buy-side M&A",
    "Buy-outs",
    "Divestitures and spin-offs",
    "Joint ventures",
    "Public-private partnerships",
    "Transaction support",
    "Regulatory capital consolidation",
    "M&A deal tracking",
    "IPO market intelligence",
  ],
};

/** Service JSON-LD for the What We Do page. */
export const SERVICE_SCHEMA: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "M&A execution",
  name: "M&A execution services",
  provider: { "@type": "Organization", name: LEGAL_NAME, url: SITE + "/" },
  areaServed: "Cross-border, with a core focus on Africa",
  description:
    "Sell-side and buy-side M&A execution, buy-outs, divestitures and spin-offs, joint ventures, public-private partnerships and transaction support, run by one senior team from diagnosis to completion.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Mandate formats",
    itemListElement: [
      "Sell-side and buy-side M&A",
      "Buy-outs (MBO / LBO)",
      "Divestitures and spin-offs",
      "Joint ventures",
      "Public-private partnerships",
      "Transaction support",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
};
