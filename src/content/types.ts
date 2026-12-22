/** Content model shared by every research article and briefing. */

export type Block =
  | { t: 'lead'; text: string }
  | { t: 'p'; text: string }
  /** Trusted paragraph markup: only <sub>, <sup>, <em>, <strong>, <a> inside. */
  | { t: 'rich'; html: string }
  | { t: 'h2'; id?: string; text: string }
  | { t: 'h3'; text: string }
  | { t: 'ul'; items: string[]; html?: boolean }
  | { t: 'ol'; items: string[]; html?: boolean }
  | { t: 'formula'; expr: string; note: string; source?: string }
  | { t: 'callout'; title: string; text: string }
  | { t: 'quote'; text: string; cite?: string }
  | { t: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { t: 'refs'; items: string[] };

export type ArticleKind = 'Research' | 'Briefing' | 'Playbook';

export interface ArticleFaq {
  q: string;
  a: string;
}

export interface Article {
  /** URL slug: /research/<slug> */
  slug: string;
  /** Page title + h1 (kept under 60 characters for SERPs). */
  title: string;
  /** Short SEO title used in metadata where the display title is longer. */
  seoTitle?: string;
  /** Standfirst shown under the h1. */
  dek: string;
  /** Small-caps category chip. */
  category: string;
  /** Editorial shelf: Research paper, Briefing or Playbook. */
  kind?: ArticleKind;
  /** ISO date (datePublished). */
  date: string;
  /** Human date shown on cards and headers. */
  dateDisplay: string;
  /** Reading time, minutes. */
  minutes: number;
  /** Meta description, 140-158 characters. */
  metaDesc: string;
  /** 3-5 takeaways shown in the "Key points" bullet card. */
  keyPoints: string[];
  /** Topic tags from the question bank. */
  topics: string[];
  /** Optional featured flag for the insights hero. */
  featured?: boolean;
  /** Optional FAQs rendered on-page and in FAQPage structured data. */
  faqs?: ArticleFaq[];
  body: Block[];
}
