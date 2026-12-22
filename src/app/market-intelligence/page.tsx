import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/page-hero";
import MarketExplorer from "../../components/market-explorer";
import CtaBand from "../../components/cta-band";
import { ResearchCard } from "../../components/research-view";
import { JsonLd } from "../../components/jsonld";
import { buildMetadata } from "../../lib/seo";
import { pageGraph } from "../../lib/schema";
import { SITE } from "../../lib/site";
import { getArticle } from "../../content";
import {
  MNA_STATS,
  IPO_STATS,
  MNA_TAKEAWAYS,
  IPO_TAKEAWAYS,
  MARKET_SOURCES,
  DATA_AS_OF,
} from "../../content/market-data";

const TITLE = "Market Intelligence — M&A Deals and IPO Monitor | Murivest M&A Co. Ltd";
const DESCRIPTION =
  "Completed M&A deals, deal watch and the global IPO monitor for 2026. Sourced, dated market intelligence on transaction values, sectors and listings for boards.";

export const metadata: Metadata = buildMetadata({
  path: "/market-intelligence",
  title: TITLE,
  description: DESCRIPTION,
});

const PAGE_FAQS = [
  {
    q: "What is Murivest Market Intelligence?",
    a: "It is a public record of large M&A transactions and IPOs, compiled from company filings, exchange notices, EY, LSEG/Reuters and named press reports. It is designed to help boards read the market before they start a process.",
  },
  {
    q: "Are these deals Murivest mandates?",
    a: "No. The tracker covers public transactions by other companies. It does not describe any Murivest mandate, client or result. Murivest does not publish client names or completed-deal claims without consent.",
  },
  {
    q: "How often is the data updated?",
    a: "The 2026 year-in-review data is as of 22 December 2026. Deal statuses and IPO proceeds are updated as public sources change. Always confirm current figures with primary filings before relying on them.",
  },
  {
    q: "What is the difference between base proceeds and final proceeds?",
    a: "Base proceeds are the gross amount raised before the underwriters' option to buy additional shares. Final proceeds include any overallotment option exercised. Both are shown where public sources report them.",
  },
];

const ARTICLE_SLUGS = [
  "biggest-ma-deals-2026-completed",
  "ma-outlook-2027-boards",
  "ipo-market-2026-board-lessons",
  "ipo-vs-trade-sale-exit-route",
];

const DATASET_SCHEMA: Record<string, unknown> = {
  "@type": "Dataset",
  "@id": SITE + "/market-intelligence#dataset",
  name: "Murivest Market Intelligence — 2026 M&A and IPO tracker",
  description:
    "Completed M&A transactions, announced transactions under regulatory review, and the largest global IPOs of 2026, with values, dates and sources.",
  creator: { "@type": "Organization", name: "Murivest M&A Co. Ltd", url: SITE + "/" },
  temporalCoverage: "2026",
  dateModified: "2026-12-22",
  isAccessibleForFree: true,
  keywords: ["M&A deals 2026", "completed mergers and acquisitions", "IPOs 2026", "global IPO monitor"],
  url: SITE + "/market-intelligence",
};

export default function MarketIntelligencePage() {
  const graph = pageGraph({
    path: "/market-intelligence",
    name: TITLE,
    description: DESCRIPTION,
    type: "CollectionPage",
    trail: [["Market Intelligence", "/market-intelligence"]],
    faqs: PAGE_FAQS,
    extra: [DATASET_SCHEMA],
  });

  const articles = ARTICLE_SLUGS.map((slug) => getArticle(slug)).filter(
    (a): a is NonNullable<typeof a> => Boolean(a)
  );

  return (
    <>
      <JsonLd data={graph} />

      <PageHero
        kicker="Market intelligence"
        title="The deal and IPO record, without the noise."
        intro="Large transactions close every week. Headlines blur price, structure and certainty. This desk keeps a clean record: who bought whom, what they paid, how the deal was funded and whether it actually completed."
        img="/images/hero-insights.webp"
        alt="Charts and a fountain pen on a dark desk under a bronze lamp"
        meta={[`Data as of ${DATA_AS_OF}`, "Public sources only", "Not investment advice"]}
        ctas={[
          { label: "Open the M&A tracker", href: "#tracker" },
          { label: "Read the 2026 M&A outlook", href: "/research/ma-outlook-2027-boards", ghost: true },
        ]}
        caption="2026 in review: $5.1 trillion of announced M&A; $410 billion of IPO proceeds."
      />

      {/* Year in numbers */}
      <section className="section" id="year-in-numbers" aria-labelledby="numbers-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> 2026 in numbers
              </p>
              <h2 className="reveal" id="numbers-title">
                A record year for value. A selective year for issuers.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                Global M&amp;A value rose 16% to about $5.1 trillion through 21 December, according to
                LSEG data reported by Reuters. IPO proceeds rose 119% to $410.3 billion on 1,125
                listings, according to EY. In both markets, a small number of very large transactions
                did most of the work.
              </p>
              <p>
                That concentration is the story. It tells a board what buyers and public investors
                are paying for — and what they are not.
              </p>
            </div>
          </div>

          <div className="stat-grid">
            {MNA_STATS.map((s) => (
              <div className="stat-card reveal" key={s.label}>
                <p className="stat-value">{s.value}</p>
                <p className="stat-label">{s.label}</p>
                <p className="stat-note">{s.note}</p>
              </div>
            ))}
          </div>
          <div className="stat-grid stat-grid--secondary">
            {IPO_STATS.map((s) => (
              <div className="stat-card reveal" key={s.label}>
                <p className="stat-value">{s.value}</p>
                <p className="stat-label">{s.label}</p>
                <p className="stat-note">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explorer */}
      <section className="section section--tint" id="tracker" aria-labelledby="tracker-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> The tracker
              </p>
              <h2 className="reveal" id="tracker-title">
                Completed deals. Live deal watch. Global IPO monitor.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                Search by company, sector or region. Every entry shows the value basis, the date and
                the source. Completed deals are separated from transactions still under regulatory
                review or in an offer period, because a signed deal is not yet a closed one.
              </p>
              <p>
                The table is a public record, not a recommendation. Use it to benchmark, to prepare a
                board paper, or to see what strategic buyers are paying for.
              </p>
            </div>
          </div>
          <span id="ipo-monitor" className="anchor-offset" aria-hidden="true" />
          <MarketExplorer />
        </div>
      </section>

      {/* What it means for boards */}
      <section className="section" id="what-it-means" aria-labelledby="signal-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> The signal for boards
              </p>
              <h2 className="reveal" id="signal-title">
                What the data means for your strategy.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                A tracker is only useful if it changes a decision. Four readings matter for boards
                considering a sale, a purchase or a listing in the next twelve months.
              </p>
            </div>
          </div>
          <div className="two-col-lists">
            <div>
              <h3 className="list-heading">M&amp;A: scale, stock and clearance</h3>
              <ul className="signal-list">
                {MNA_TAKEAWAYS.map((t) => (
                  <li key={t.title}>
                    <strong>{t.title}.</strong> {t.text}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="list-heading">IPOs: size, speed and selectivity</h3>
              <ul className="signal-list">
                {IPO_TAKEAWAYS.map((t) => (
                  <li key={t.title}>
                    <strong>{t.title}.</strong> {t.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related reading */}
      <section className="section section--tint" aria-labelledby="market-reading-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Read the analysis
              </p>
              <h2 className="reveal" id="market-reading-title">
                From the record to the decision.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                The tracker gives you the facts. These briefings and playbooks help the board decide
                what to do with them.
              </p>
            </div>
          </div>
          <div className="research-grid research-grid--two">
            {articles.map((a) => (
              <ResearchCard key={a.slug} article={a} path={"/research/" + a.slug} />
            ))}
          </div>
        </div>
      </section>

      {/* Methodology and sources */}
      <section className="section" id="methodology" aria-labelledby="methodology-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Method and sources
              </p>
              <h2 className="reveal" id="methodology-title">
                How we compile the record.
              </h2>
              <div className="method-note reveal">
                <p>
                  <strong>What counts.</strong> Large M&amp;A transactions and public share offerings
                  announced or completed in 2026 that were reported by company filings, exchange
                  notices or named media. Values are as reported at announcement; where parties did not
                  disclose a value, the figure is labelled “reported”.
                </p>
                <p>
                  <strong>How values differ.</strong> Enterprise value includes debt; equity value does
                  not. Headline value and completion value can differ after adjustments, purchase
                  accounting or closing conditions. The basis is stated on every row.
                </p>
                <p>
                  <strong>What is not included.</strong> This is not a complete list of all deals, and
                  it includes no Murivest mandates. Murivest does not raise capital, place equity or
                  invest. Nothing here is an offer, a solicitation or investment advice.
                </p>
                <p>
                  <strong>Status.</strong> Completed means the transaction was reported complete as of
                  the date shown. Pending means announced, agreed or in an offer period but not
                  reported complete. Definitions and statuses can change after this page is updated.
                </p>
              </div>
            </div>
            <div className="col-body reveal">
              <p className="sources-head">Sources consulted</p>
              <ul className="source-list">
                {MARKET_SOURCES.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                    <span>{s.note}</span>
                  </li>
                ))}
              </ul>
              <p className="sources-foot">
                Headline photo: charts and a fountain pen on a dark desk. Compiled 22 December 2026.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Put the market in front of your board."
        body="A confidential diagnostic shows how the data applies to your company: what comparable transactions say about value, which buyers are active, and what the next quarter should decide."
        primaryLabel="Request a confidential board diagnostic"
        primaryHref="/contact"
      />
    </>
  );
}
