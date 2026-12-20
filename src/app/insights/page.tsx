/** Insights and research (/insights): perspectives by theme, the searchable
 *  research library, and the question bank. */
import type { Metadata } from "next";
import PageHero from "../../components/page-hero";
import { ARTICLES } from "../../content";
import { TOPIC_GROUPS } from "../../content/topics";
import { TopicIndex, ResearchFoot, ResearchCard } from "../../components/research-view";
import ResearchIndex from "../../components/research-index";
import CtaBand from "../../components/cta-band";
import { JsonLd } from "../../components/jsonld";
import { buildMetadata } from "../../lib/seo";
import { SITE } from "../../lib/site";
import { CTA } from "../../lib/site";

export const metadata: Metadata = buildMetadata({
  path: "/insights",
  title: "Insights and Research | Murivest M&A Co. Ltd",
  description:
    "Perspectives on M&A execution, negotiation discipline, restructuring, ownership transition, regulatory sequencing, transaction governance and acquisition strategy — plus research notes on the methods behind them.",
});

interface Theme {
  num: string;
  name: string;
  thesis: string;
  link: string;
  linkLabel: string;
}

const THEMES: Theme[] = [
  {
    num: "01",
    name: "M&A execution",
    thesis:
      "The process is the product. Execution quality shows up in the calendar and the record before it shows up in the price.",
    link: "/research/diligence-that-prices-risk",
    linkLabel: "Diligence that prices risk",
  },
  {
    num: "02",
    name: "Negotiation discipline",
    thesis:
      "Leverage is built in Position and spent in Negotiate. Bids compare; they do not plead. Exclusivity is granted, never requested.",
    link: "/research/what-a-control-premium-actually-buys",
    linkLabel: "What a control premium actually buys",
  },
  {
    num: "03",
    name: "Restructuring",
    thesis:
      "A balance sheet that cannot meet a requirement alone may meet it combined, shrunk or sold — decided early, in that order of availability.",
    link: "/capital-thresholds",
    linkLabel: "The Capital Threshold Monitor",
  },
  {
    num: "04",
    name: "Ownership transition",
    thesis:
      "Founder exits and family succession are transaction questions with a deadline. The process starts before the decision does, or the decision makes itself.",
    link: "/research/venture-backed-exits-what-the-cycle-teaches",
    linkLabel: "Venture-backed exits: what the cycle teaches",
  },
  {
    num: "05",
    name: "Regulatory sequencing",
    thesis:
      "The regulator's calendar outranks the board's. Filings, consents and standstills are sequenced before marketing — never negotiated with afterwards.",
    link: "/research/the-clearance-ledger",
    linkLabel: "The clearance ledger",
  },
  {
    num: "06",
    name: "Transaction governance",
    thesis:
      "Decision gates, negotiation logs, conditions registers: the record a board is later judged by is the record it kept while the process ran.",
    link: "/process",
    linkLabel: "How we run a mandate",
  },
  {
    num: "07",
    name: "Acquisition strategy",
    thesis:
      "Undervaluation is a screen, not a strategy. A catalyst converts it, diligence prices it, and the margin of safety is computed before the first call.",
    link: "/research/buying-the-undervalued-company",
    linkLabel: "Buying the undervalued company",
  },
];

const HUB_SCHEMA: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Murivest M&A Co. Ltd Insights and Research",
  description:
    "Perspectives on the decisions a transaction forces, and research papers on valuation, structures, process, capital and regulation.",
  url: SITE + "/insights",
  hasPart: ARTICLES.map((a) => ({
    "@type": "BlogPosting",
    headline: a.title,
    url: SITE + "/research/" + a.slug,
    datePublished: a.date,
  })),
};

export default function InsightsPage() {
  const newest = ARTICLES.slice(0, 3);
  return (
    <>
      <PageHero
        kicker="Insights and research"
        title="What boards ask, answered plainly."
        intro="Two shelves. Perspectives: short, board-memo essays on the decisions a transaction forces. Research notes: longer papers on the methods behind valuation, structures, process and regulation. Neither is a brochure, and neither describes a client mandate."
        img="/images/hero-insights.webp"
        alt="Charts and a fountain pen on a dark desk under a bronze lamp"
        ctas={[{ label: "Request a confidential board diagnostic", href: CTA.href }]}
      />

      {/* Perspectives by theme */}
      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> Perspectives
              </p>
              <h2 className="reveal">Seven themes, one test: does it help a board decide?</h2>
            </div>
            <div className="col-body reveal">
              <p>
                Each theme below is written the way a board memo is written: short sentences, the
                decision named, the clock respected. Where a theme runs deeper than an essay, the
                research note that carries the working is linked.
              </p>
            </div>
          </div>
          <ol className="theme-grid">
            {THEMES.map((t) => (
              <li className="theme-card card reveal" key={t.num} id={t.name.toLowerCase().replace(/[^a-z]+/g, "-")}>
                <p className="num">{t.num}</p>
                <h3>{t.name}</h3>
                <p className="theme-thesis">{t.thesis}</p>
                <p className="theme-link">
                  <a href={t.link}>Related: {t.linkLabel} →</a>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Newest research */}
      <section className="section section--tint">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> Research notes
              </p>
              <h2 className="reveal">Start with the newest three.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                Methodology papers on public finance and regulatory mechanics — the literature, the
                arithmetic, and what the transaction process must do about both. They are not internal
                strategy documents, and they describe no client mandate.
              </p>
            </div>
          </div>
          <div className="research-grid">
            {newest.map((a) => (
              <ResearchCard key={a.slug} article={a} path={"/research/" + a.slug} />
            ))}
          </div>
        </div>
      </section>

      {/* Searchable library */}
      <section className="section">
        <div className="container">
          <div className="grid band-head">
            <p className="sec-kicker reveal">THE LIBRARY</p>
            <h2 className="col-main reveal">Search the papers.</h2>
            <p className="col-body reveal">
              Six categories: valuation, capital, transaction structures, regulation, deal process and
              corporate finance. Each paper states what the literature established and what the
              transaction process must do about it; the references are to the published record.
            </p>
          </div>
          <ResearchIndex articles={ARTICLES} />
        </div>
      </section>

      {/* Question bank */}
      <section className="section">
        <div className="container">
          <div className="grid band-head">
            <p className="sec-kicker reveal">THE QUESTION BANK</p>
            <h2 className="col-main reveal">Questions we are asked.</h2>
            <p className="col-body reveal">
              The questions that open most first conversations, grouped by subject, each linked to the
              paper that carries the working answer.
            </p>
          </div>
          <TopicIndex groups={TOPIC_GROUPS} />
        </div>
      </section>

      <CtaBand
        title="Take the question to a partner."
        body="If a paper stops short of the decision your board is facing, a confidential diagnostic finishes it: where the clocks stand, which options remain open, what to decide next quarter."
      />
      <ResearchFoot />
      <JsonLd data={HUB_SCHEMA} />
    </>
  );
}
