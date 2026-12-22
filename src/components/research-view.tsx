/** Research components: cards, topic index, article body renderer, TOC and
 *  foot band. Ported from the zero-dependency TSX layer to native React. */
import Link from "next/link";
import type { Article, Block } from "../content/types";
import type { TopicGroup } from "../content/topics";
import { articleKind, KIND_LABEL } from "../content";

/* ---- article imagery -------------------------------------------------------- */

export const ARTICLE_IMG: Record<string, { src: string; w: number; h: number; alt: string }> = {
  "ma-outlook-2027-boards": {
    src: "/images/mid-skyline.webp", w: 1344, h: 768,
    alt: "Institutional skyline in evening light, seen across water",
  },
  "ipo-market-2026-board-lessons": {
    src: "/images/hero-insights.webp", w: 1344, h: 768,
    alt: "Charts and a fountain pen on a dark desk under a bronze lamp",
  },
  "biggest-ma-deals-2026-completed": {
    src: "/images/mid-atrium.webp", w: 1344, h: 768,
    alt: "Bank atrium with a stone floor and a brass-railed staircase",
  },
  "how-to-sell-a-company-board-playbook": {
    src: "/images/mid-signing.webp", w: 1344, h: 768,
    alt: "Hands at a signing table over an open agreement",
  },
  "how-to-buy-a-company-csuite-guide": {
    src: "/images/mid-term-sheets.webp", w: 1344, h: 768,
    alt: "Stacked term sheets with a bronze paperweight on a dark desk",
  },
  "ai-mna-diligence-buying-technology": {
    src: "/images/sector-technology.webp", w: 1152, h: 864,
    alt: "Server aisle with status lights receding into depth",
  },
  "cross-border-ma-africa-regulatory-playbook": {
    src: "/images/mid-industry.webp", w: 1344, h: 768,
    alt: "Warehouse aisles with racked pallets receding into depth",
  },
  "valuation-multiples-board-guide": {
    src: "/images/mid-research.webp", w: 1344, h: 768,
    alt: "Open ledger pages with ruled columns and marginal annotations",
  },
  "first-100-days-post-merger-integration": {
    src: "/images/hero-firm.webp", w: 1344, h: 768,
    alt: "Executive boardroom with a long table and floor-to-ceiling windows",
  },
  "buy-side-vs-sell-side-ma": {
    src: "/images/mid-glass.webp", w: 1344, h: 768,
    alt: "Glass curtain-wall facade reflecting an overcast sky",
  },
  "family-business-succession-exit": {
    src: "/images/mid-registry.webp", w: 1344, h: 768,
    alt: "Leather-bound registry volumes on library shelving",
  },
  "ipo-vs-trade-sale-exit-route": {
    src: "/images/hero-research.webp", w: 1344, h: 768,
    alt: "Bound research papers beside a fountain pen on a dark library table",
  },
  "buying-the-undervalued-company": {
    src: "/images/mid-signing.webp", w: 1344, h: 768,
    alt: "Hands at a signing table over an open agreement",
  },
  "capm-in-the-deal-room": {
    src: "/images/mid-skyline.webp", w: 1344, h: 768,
    alt: "Institutional skyline in evening light, seen across water",
  },
  "tobins-q-and-the-timing-of-a-transaction": {
    src: "/images/mid-research.webp", w: 1344, h: 768,
    alt: "Open ledger pages with ruled columns and marginal annotations",
  },
  "venture-backed-exits-what-the-cycle-teaches": {
    src: "/images/mid-glass.webp", w: 1344, h: 768,
    alt: "Glass curtain-wall facade reflecting an overcast sky",
  },
  "joint-ventures-structure-before-the-signature": {
    src: "/images/mid-registry.webp", w: 1344, h: 768,
    alt: "Leather-bound registry volumes on library shelving",
  },
  "diligence-that-prices-risk": {
    src: "/images/mid-term-sheets.webp", w: 1344, h: 768,
    alt: "Stacked term sheets with a bronze paperweight on a dark desk",
  },
  "the-clearance-ledger": {
    src: "/images/mid-industry.webp", w: 1344, h: 768,
    alt: "Warehouse aisles with racked pallets receding into depth",
  },
  "what-a-control-premium-actually-buys": {
    src: "/images/mid-atrium.webp", w: 1344, h: 768,
    alt: "Bank atrium with a stone floor and a brass-railed staircase",
  },
};

export function articleImage(article: Article) {
  return (
    ARTICLE_IMG[article.slug] ?? {
      src: "/images/hero-insights.webp",
      w: 1344,
      h: 768,
      alt: "Charts and a fountain pen on a dark desk under a bronze lamp",
    }
  );
}

/* ---- shared bits ------------------------------------------------------------- */

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function articleSections(article: Article): Array<{ id: string; text: string }> {
  return article.body
    .filter((b): b is Extract<Block, { t: "h2" }> => b.t === "h2")
    .map((b) => ({ id: b.id ?? slugify(b.text), text: b.text }));
}

export function MetaLine({ article }: { article: Article }) {
  const kind = articleKind(article);
  return (
    <p className="research-meta reveal">
      <span className="chip">{article.category}</span>
      <span className="meta-kind">{KIND_LABEL[kind]}</span>
      <time dateTime={article.date}>{article.dateDisplay}</time>
      <span className="meta-sep" aria-hidden="true">·</span>
      <span>{article.minutes} min read</span>
    </p>
  );
}

export function ResearchCard({
  article,
  path,
  featured = false,
}: {
  article: Article;
  path: string;
  featured?: boolean;
}) {
  const img = articleImage(article);
  const kind = articleKind(article);
  return (
    <article className={`card research-card reveal${featured ? " research-card--featured" : ""}`}>
      <Link href={path} className="card-img" tabIndex={-1} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img.src} alt="" width={img.w} height={img.h} loading="lazy" />
      </Link>
      <div className="research-card-body">
        <p className="research-meta">
          <span className="chip">{article.category}</span>
          <span className="meta-kind">{KIND_LABEL[kind]}</span>
        </p>
        <h3>
          <Link href={path}>{article.title}</Link>
        </h3>
        <p className="research-card-dek">{article.dek}</p>
        <p className="research-card-foot">
          <time dateTime={article.date}>{article.dateDisplay}</time>
          <span className="meta-sep" aria-hidden="true">·</span>
          <span>{article.minutes} min read</span>
          <span className="research-more">
            <Link href={path} aria-label={`Read ${article.title}`}>
              Read <span aria-hidden="true">→</span>
            </Link>
          </span>
        </p>
      </div>
    </article>
  );
}

export function ResearchGrid({ articles, pathFor }: { articles: Article[]; pathFor: (a: Article) => string }) {
  return (
    <div className="research-grid">
      {articles.map((a) => (
        <ResearchCard key={a.slug} article={a} path={pathFor(a)} />
      ))}
    </div>
  );
}

/* ---- topic index --------------------------------------------------------------- */

export function TopicIndex({ groups }: { groups: TopicGroup[] }) {
  return (
    <div className="topic-grid">
      {groups.map((g) => (
        <article className="card bullet-card topic-card reveal" id={g.slug} key={g.slug}>
          <h3>{g.name}</h3>
          <p className="topic-intro">{g.intro}</p>
          <ul className="topic-list">
            {g.questions.map((t) => (
              <li key={t.q}>
                <p className="topic-q">
                  <Link href={t.href}>{t.q}</Link>
                </p>
                <p className="topic-a">{t.a}</p>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

/* ---- body blocks ----------------------------------------------------------------- */

function Formula({ b }: { b: Extract<Block, { t: "formula" }> }) {
  return (
    <div className="formula formula--article reveal">
      <p className="formula-eq" dangerouslySetInnerHTML={{ __html: b.expr }} />
      <p className="formula-note">{b.note}</p>
      {b.source ? <p className="formula-source">{b.source}</p> : null}
    </div>
  );
}

function TableBlock({ b }: { b: Extract<Block, { t: "table" }> }) {
  return (
    <figure className="article-table reveal">
      <div className="table-scroll" tabIndex={0} role="region" aria-label={b.caption ?? "Data table"}>
        <table>
          <thead>
            <tr>
              {b.head.map((cell) => (
                <th scope="col" key={cell}>{cell}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {b.caption ? <figcaption>{b.caption}</figcaption> : null}
    </figure>
  );
}

function Items({ items, html, ordered }: { items: string[]; html?: boolean; ordered: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  const cls = ordered ? "article-list article-list--ol" : "article-list";
  return (
    <Tag className={cls}>
      {items.map((item, i) =>
        html ? <li key={i} dangerouslySetInnerHTML={{ __html: item }} /> : <li key={i}>{item}</li>
      )}
    </Tag>
  );
}

export function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "lead":
      return <p className="article-lead reveal">{b.text}</p>;
    case "p":
      return <p className="reveal">{b.text}</p>;
    case "rich":
      return <p className="reveal" dangerouslySetInnerHTML={{ __html: b.html }} />;
    case "h2":
      return <h2 className="reveal" id={b.id ?? slugify(b.text)}>{b.text}</h2>;
    case "h3":
      return <h3 className="reveal">{b.text}</h3>;
    case "ul":
      return <Items items={b.items} html={b.html} ordered={false} />;
    case "ol":
      return <Items items={b.items} html={b.html} ordered={true} />;
    case "formula":
      return <Formula b={b} />;
    case "callout":
      return (
        <aside className="callout reveal">
          <p className="callout-title">{b.title}</p>
          <p>{b.text}</p>
        </aside>
      );
    case "quote":
      return (
        <blockquote className="pull-quote reveal">
          <p>{b.text}</p>
          {b.cite ? <cite>{b.cite}</cite> : null}
        </blockquote>
      );
    case "table":
      return <TableBlock b={b} />;
    case "refs":
      return (
        <div className="refs reveal">
          <p className="refs-head">References and sources</p>
          <ol className="refs-list">
            {b.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        </div>
      );
    default:
      return null;
  }
}

export function ArticleBody({ article }: { article: Article }) {
  return (
    <>
      {article.body.map((b, i) => (
        <BlockView key={i} b={b} />
      ))}
    </>
  );
}

/* ---- standard footer band ----------------------------------------------------------- */

export function ResearchFoot() {
  return (
    <footer className="section research-foot">
      <div className="container">
        <div className="grid">
          <div className="research-foot-copy">
            <p className="sec-kicker reveal">WHERE THIS ENTERS THE WORK</p>
            <p className="reveal">
              These pages are research and market briefings, not a service description. The work runs on
              four pages, and every engagement begins with a confidential conversation.
            </p>
            <ul className="research-foot-links reveal">
              <li><Link href="/what-we-do">What we do</Link></li>
              <li><Link href="/process">Process</Link></li>
              <li><Link href="/market-intelligence">Market Intelligence</Link></li>
              <li><Link href="/capital-thresholds">Capital Threshold Monitor</Link></li>
              <li><Link href="/sectors">Sectors</Link></li>
              <li><Link href="/why-murivest">Why Murivest</Link></li>
              <li><Link href="/contact">Request a diagnostic</Link></li>
            </ul>
          </div>
          <p className="research-disclaimer reveal">
            Murivest M&amp;A Co. Ltd publishes its research pages for information. They are not an
            offer, a solicitation, or a recommendation to buy or sell any security or business, and
            they do not describe any client mandate. Market data is compiled from public sources and
            may change. The firm does not raise capital, does not place equity, and does not invest.
            See the <Link href="/legal">legal page</Link> for scope and terms.
          </p>
        </div>
      </div>
    </footer>
  );
}
