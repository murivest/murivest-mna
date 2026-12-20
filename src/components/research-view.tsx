/** Research components: cards, topic index, article body renderer, foot band.
 *  Ported from the zero-dependency TSX layer to native React. */
import Link from "next/link";
import type { Article, Block } from "../content/types";
import type { TopicGroup } from "../content/topics";

/* ---- article imagery -------------------------------------------------------- */

export const ARTICLE_IMG: Record<string, { src: string; w: number; h: number; alt: string }> = {
  "buying-the-undervalued-company": {
    src: "/images/mid-signing.webp", w: 1344, h: 768,
    alt: "A fountain pen resting on a signed agreement in a dark boardroom",
  },
  "capm-in-the-deal-room": {
    src: "/images/mid-skyline.webp", w: 1344, h: 768,
    alt: "Glass towers at dusk seen from a high floor, warm window lights",
  },
  "tobins-q-and-the-timing-of-a-transaction": {
    src: "/images/mid-research.webp", w: 1344, h: 768,
    alt: "Printed financial charts and a laptop on a dark desk under a lamp",
  },
  "venture-backed-exits-what-the-cycle-teaches": {
    src: "/images/mid-glass.webp", w: 1344, h: 768,
    alt: "Geometry of a modern glass and steel facade at dusk",
  },
  "joint-ventures-structure-before-the-signature": {
    src: "/images/mid-registry.webp", w: 1344, h: 768,
    alt: "Bound agreements tied with ribbon and a brass document fastener on dark marble",
  },
  "diligence-that-prices-risk": {
    src: "/images/mid-term-sheets.webp", w: 1344, h: 768,
    alt: "Bound reports and printed financial tables arranged on a dark desk beside a brass ruler",
  },
  "the-clearance-ledger": {
    src: "/images/mid-industry.webp", w: 1344, h: 768,
    alt: "Energy infrastructure at dusk, transmission lines and storage silos",
  },
  "what-a-control-premium-actually-buys": {
    src: "/images/mid-skyline.webp", w: 1344, h: 768,
    alt: "Glass towers at dusk seen from a high floor, warm window lights",
  },
};

/* ---- shared bits ------------------------------------------------------------- */

export function MetaLine({ article }: { article: Article }) {
  return (
    <p className="research-meta reveal">
      <span className="chip">{article.category}</span>
      <time dateTime={article.date}>{article.dateDisplay}</time>
      <span className="meta-sep">·</span>
      <span>{article.minutes} min read</span>
    </p>
  );
}

export function ResearchCard({ article, path }: { article: Article; path: string }) {
  const img = ARTICLE_IMG[article.slug];
  return (
    <article className="card research-card reveal">
      {img ? (
        <div className="card-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img.src} alt={img.alt} width={img.w} height={img.h} loading="lazy" />
        </div>
      ) : null}
      <p className="research-meta">
        <span className="chip">{article.category}</span>
        <time dateTime={article.date}>{article.dateDisplay}</time>
        <span className="meta-sep">·</span>
        <span>{article.minutes} min read</span>
      </p>
      <h3>
        <Link href={path}>{article.title}</Link>
      </h3>
      <p className="research-card-dek">{article.dek}</p>
      <p className="research-more">
        <Link href={path}>Read the paper →</Link>
      </p>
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
      <div className="table-scroll">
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
      return <h2 className="reveal" id={b.id}>{b.text}</h2>;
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
    case "table":
      return <TableBlock b={b} />;
    case "refs":
      return (
        <div className="refs reveal">
          <p className="refs-head">References</p>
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
            <p className="reveal">These pages are research, not a service description. The work itself runs on four pages, and every engagement begins with a conversation.</p>
            <ul className="research-foot-links reveal">
              <li><Link href="/what-we-do">What we do</Link></li>
              <li><Link href="/process">Process</Link></li>
              <li><Link href="/capital-thresholds">Capital Threshold Monitor</Link></li>
              <li><Link href="/sectors">Sectors</Link></li>
              <li><Link href="/why-murivest">Why Murivest</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <p className="research-disclaimer reveal">
            Murivest M&amp;A Co. Ltd publishes its research pages for information. They are not an
            offer, a solicitation, or a recommendation to buy or sell any security or business, and
            they do not describe any service outside the scope stated on the{" "}
            <Link href="/legal">legal page</Link>. The firm does not raise capital, does not place
            equity, and does not invest.
          </p>
        </div>
      </div>
    </footer>
  );
}
