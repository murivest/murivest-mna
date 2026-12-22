import type { Article } from './types';
import { buyout } from './articles/buyout';
import { capm } from './articles/capm';
import { qtheory } from './articles/qtheory';
import { jv } from './articles/jv';
import { venture } from './articles/venture';
import { clearance } from './articles/clearance';
import { diligence } from './articles/diligence';
import { control } from './articles/control';
import { maOutlook2027 } from './articles/ma-outlook-2027';
import { ipoWindow2026 } from './articles/ipo-window-2026';
import { biggestDeals2026 } from './articles/biggest-deals-2026';
import { sellCompanyPlaybook } from './articles/sell-company-playbook';
import { buyCompanyGuide } from './articles/buy-company-guide';
import { aiMnaDiligence } from './articles/ai-mna-diligence';
import { africaCrossBorder } from './articles/africa-cross-border';
import { valuationMultiples } from './articles/valuation-multiples';
import { first100Days } from './articles/first-100-days';
import { buySideVsSellSide } from './articles/buy-side-vs-sell-side';
import { familyBusinessExit } from './articles/family-business-exit';
import { ipoVsTradeSale } from './articles/ipo-vs-trade-sale';

/** Newest first. Order is the research index order. */
export const ARTICLES: Article[] = [
  maOutlook2027,
  ipoWindow2026,
  biggestDeals2026,
  sellCompanyPlaybook,
  buyCompanyGuide,
  aiMnaDiligence,
  africaCrossBorder,
  buyout,
  valuationMultiples,
  first100Days,
  buySideVsSellSide,
  capm,
  familyBusinessExit,
  ipoVsTradeSale,
  qtheory,
  jv,
  venture,
  clearance,
  diligence,
  control,
];

export const ARTICLE_CATEGORIES: string[] = Array.from(
  new Set(ARTICLES.map((a) => a.category))
);

export const KIND_LABEL: Record<NonNullable<Article['kind']>, string> = {
  Research: 'Research paper',
  Briefing: 'Market briefing',
  Playbook: 'Board playbook',
};

export function articleKind(a: Article): NonNullable<Article['kind']> {
  return a.kind ?? 'Research';
}

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

/** Related reading: explicit picks first, then articles sharing a category. */
export function relatedArticles(article: Article, limit = 3): Article[] {
  const pool = ARTICLES.filter((a) => a.slug !== article.slug);
  const sameCategory = pool.filter((a) => a.category === article.category);
  const kind = articleKind(article);
  const sameKind = pool.filter((a) => articleKind(a) === kind);
  const merged: Article[] = [];
  for (const a of [...sameCategory, ...sameKind, ...pool]) {
    if (!merged.some((m) => m.slug === a.slug)) merged.push(a);
    if (merged.length >= limit) break;
  }
  return merged;
}

export type { Article };
