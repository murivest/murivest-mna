import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../components/page-hero";
import TrustBar from "../components/trust-bar";
import { ProcessStrip } from "../components/process";
import Formats from "../components/formats";
import CapitalChart from "../components/capital-chart";
import CorporateMandates from "../components/corporate-mandates";
import MarketHighlights from "../components/market-highlights";
import Faq from "../components/faq";
import CtaBand from "../components/cta-band";
import { ResearchCard } from "../components/research-view";
import { JsonLd } from "../components/jsonld";
import { HOME_FAQS } from "../content/home-faqs";
import { ARTICLES } from "../content";
import { buildMetadata } from "../lib/seo";
import { DEFINITION, pageGraph } from "../lib/schema";
import { CTA, CTA_NDA } from "../lib/site";

const TITLE = "Murivest M&A Co. Ltd — M&A Execution, Run Properly";
const DESCRIPTION =
  "Murivest M&A Co. Ltd runs sell-side and buy-side M&A, buy-outs, divestitures and joint ventures for large corporates and licensed institutions. Senior-led. NDA-first. Cross-border.";

export const metadata: Metadata = buildMetadata({
  path: "/",
  title: TITLE,
  description: DESCRIPTION,
});

const PROBLEMS: Array<[string, string, string]> = [
  [
    "01",
    "Regulatory clocks",
    "Approvals, notifications and consents run on the regulator's calendar, not the board's. Miss a window and the transaction pays for it — in price, in delay, or in options that quietly disappear.",
  ],
  [
    "02",
    "Capital thresholds",
    "A threshold does not negotiate. When the requirement steps up, the balance sheet meets it, combines to meet it, or shrinks to fit it. The only question is who chooses first.",
  ],
  [
    "03",
    "Succession",
    "A founder's exit, a family transition, a retiring executive team: ownership questions become transaction questions on short notice, with the whole company watching.",
  ],
  [
    "04",
    "Cross-border entry",
    "New jurisdictions add licences, filings and counterparties. Each one multiplies the process a board must hold — and the chances of a filing landing in the wrong order.",
  ],
  [
    "05",
    "Non-core divestiture",
    "The unit that no longer fits still has employees, customers and regulators. Selling it well is a process, not an announcement.",
  ],
];

const ANSWER_PROOF: Array<[string, string, string]> = [
  [
    "01",
    "Senior-led",
    "No hand-downs. The partners who scope the mandate run the mandate — from the first quiet conversation to the last filing and the completion record.",
  ],
  [
    "02",
    "NDA-first",
    "Confidentiality is agreed before substance moves. Documents follow the NDA; they never precede it. Leaks move staff, customers and price.",
  ],
  [
    "03",
    "Mandate-based",
    "One client, one side, one fee, agreed in writing and tied to the mandate. Fees follow the transaction, never the financing.",
  ],
  [
    "04",
    "Independent",
    "The firm does not raise capital, place equity or invest. The board keeps the decisions; Murivest holds the process, documented and sequenced.",
  ],
];

const SECTORS: Array<[string, string, string, string]> = [
  ["01", "Financial services", "Banks, mortgage finance and microfinance institutions facing thresholds, consolidation and licence questions.", "/images/sector-financial.webp"],
  ["02", "Insurance", "Carriers and intermediaries where paid-up capital and regulatory consent shape the deal.", "/images/sector-insurance.webp"],
  ["03", "Healthcare", "Providers and groups where licences, accreditation and continuity carry the price.", "/images/sector-healthcare.webp"],
  ["04", "Logistics and distribution", "Networks, contracts and cross-border flow. The value moves with the operations.", "/images/mid-industry.webp"],
  ["05", "Agribusiness", "Land, seasonal working capital and supply contracts under one ownership answer.", "/images/sector-agribusiness.webp"],
  ["06", "Technology and ICT", "IP, data and licensing, where diligence decides whether the asset is actually owned.", "/images/sector-technology.webp"],
];

/** Key facts: one fact per line, because machines extract lists more
 *  reliably than paragraphs. */
const FACTS: Array<[string, string]> = [
  ["Firm", "Murivest M&A Co. Ltd"],
  ["Category", "Independent M&A boutique for control transactions"],
  [
    "Mandates",
    "Sell-side and buy-side M&A; management and leveraged buy-outs; divestitures and spin-offs; joint ventures; public-private partnerships; transaction support",
  ],
  [
    "Clients",
    "Boards of large corporates and licensed institutions, Fortune 500 groups with cross-border operations, and the funds and public bodies that deal with them",
  ],
  ["Process", "Diagnose, position, match, negotiate, clear, close"],
  ["Engagement", "Mandate-based, senior-led, NDA first"],
  ["Sectors", "Financial services, insurance, healthcare, logistics and distribution, agribusiness, technology and ICT"],
  ["Intelligence", "Market Intelligence tracker, Capital Threshold Monitor, Insights and research"],
];

const RELATED: Array<[string, string, string]> = [
  ["/market-intelligence", "Market Intelligence", "Completed M&A, deal watch and the global IPO monitor for 2026, sourced and dated."],
  ["/what-we-do", "What we do", "Sell-side and buy-side M&A, buy-outs, divestitures, joint ventures and PPPs."],
  ["/process", "How we run a mandate", "Six steps with objectives, decision gates and deliverables."],
  ["/sectors", "Sectors", "Transaction types and regulatory notes for six supervised sectors."],
  ["/capital-thresholds", "Capital Threshold Monitor", "The minimum core capital path and what each step forces."],
  ["/insights", "Insights and research", "Briefings, playbooks and papers on valuation, structures, clearance and deal process."],
  ["/why-murivest", "Why Murivest", "How the firm is built and how mandates are engaged."],
];

export default function HomePage() {
  const graph = pageGraph({
    path: "/",
    name: TITLE,
    description: DESCRIPTION,
    type: "WebPage",
    faqs: HOME_FAQS,
    howTo: true,
    withServices: true,
    speakable: ["h1", ".hero-subline", "#about-murivest .definition"],
  });

  const newest = ARTICLES.slice(0, 3);

  return (
    <>
      <JsonLd data={graph} />

      <PageHero
        variant="home"
        kicker="Independent M&A counsel · Cross-border execution"
        title="When the deal decides the future, the process cannot drift."
        sub="Murivest M&A Co. Ltd runs sell-side and buy-side transactions for boards that need the process held — senior-led, NDA-first, from first diagnostic to completion."
        img="/images/hero-home.webp"
        meta={["Sell-side & buy-side M&A", "Regulated sectors", "Cross-border clearance"]}
        ctas={[
          { label: "Request a confidential board diagnostic", href: CTA.href },
          { label: "Speak with a partner under NDA", href: CTA_NDA.href, ghost: true },
        ]}
      />
      <TrustBar />

      {/* Definition and key facts: the answer comes first */}
      <section className="section" id="about-murivest" aria-labelledby="about-murivest-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> The firm
              </p>
              <h2 className="reveal" id="about-murivest-title">
                A transaction is a test of judgement. We make sure the process is equal to it.
              </h2>
            </div>
            <div className="col-body reveal">
              <p className="definition">{DEFINITION}</p>
              <p>
                The firm acts on the sell-side and the buy-side for boards of large corporates,
                licensed institutions and cross-border groups. Strategy, valuation, negotiation, due
                diligence coordination, regulatory clearance and completion sit with one senior team.
              </p>
              <p>
                You do not need another adviser who hands the file to a junior team after the pitch.
                You need someone who can hold the calendar, the record and the room — and tell the
                board what it would rather not hear.
              </p>
            </div>
          </div>
          <dl className="facts facts--key">
            {FACTS.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The board problem */}
      <section className="section section--tint" id="board-problem" aria-labelledby="board-problem-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> The board problem
              </p>
              <h2 className="reveal" id="board-problem-title">
                Five clocks no board controls.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                Boards rarely call a transaction firm because the calendar is free. They call because a
                clock they do not set has started moving. It may be a capital deadline, a licence
                condition, a founder retiring or a competitor buying first.
              </p>
              <p>
                The process that answers it must be held from the first quiet conversation to the last
                filing. If it is not, the board does not lose control all at once. It loses it one
                delayed decision at a time.
              </p>
            </div>
          </div>
          <ol className="problem-grid">
            {PROBLEMS.map(([num, name, line]) => (
              <li className="problem-card reveal" key={num}>
                <span className="problem-num">{num}</span>
                <h3>{name}</h3>
                <p>{line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Market intelligence */}
      <section className="section section--market" id="market-intelligence" aria-labelledby="market-home-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Market intelligence
              </p>
              <h2 className="reveal" id="market-home-title">
                What the market paid for in 2026.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                Strategy is easier when you can see the evidence. Our Market Intelligence desk tracks
                the large transactions that closed and the companies that listed, with values, dates
                and sources on the record.
              </p>
              <p>
                Use it to test a valuation assumption, prepare a board paper, or understand what the
                strongest buyers are buying. The data is public; the reading of it is for the board.
              </p>
            </div>
          </div>
          <MarketHighlights />
        </div>
      </section>

      {/* The Murivest answer */}
      <section className="section" id="the-answer" aria-labelledby="the-answer-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> The Murivest answer
              </p>
              <h2 className="reveal" id="the-answer-title">
                One senior team holds the process from diagnosis to completion.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                Murivest M&amp;A Co. Ltd runs mandates with a small, senior team that starts the work
                and finishes it. The partners who scope the mandate sit at the negotiation table and
                stay through completion.
              </p>
              <p>
                The board keeps the decisions. The firm keeps the process — documented, sequenced and
                independent of any financing. That separation is the point. It is what allows the
                board to trust the advice when the advice is difficult.
              </p>
              <p className="answer-claim">We hold the process. You hold the outcome.</p>
            </div>
          </div>
          <div className="answer-grid">
            {ANSWER_PROOF.map(([num, name, line]) => (
              <div className="answer-item reveal" key={name}>
                <span className="answer-num">{num}</span>
                <h3>{name}</h3>
                <p>{line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Large corporates in Africa */}
      <CorporateMandates />

      {/* Six-step process */}
      <section className="section section--tint" id="process" aria-labelledby="process-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> The process
              </p>
              <h2 className="reveal" id="process-title">
                Six steps. Every one ends in a board decision.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                Diagnose, Position, Match, Negotiate, Clear, Close. Each step has an objective, an
                information set, a decision gate and a deliverable, so the board always knows what has
                been decided, what is pending, and what the regulator is owed next.
              </p>
              <p>
                Nothing moves on the firm's momentum. The board decides at each gate; the firm holds
                the calendar and the record between them.
              </p>
            </div>
          </div>
          <ProcessStrip />
        </div>
      </section>

      {/* Representative mandate formats */}
      <section className="section" id="formats" aria-labelledby="formats-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Representative formats
              </p>
              <h2 className="reveal" id="formats-title">
                The mandates we are built for.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                These are the mandate formats the process is built around, described as situations and
                not as results. Each one ends with the question a board has to answer.
              </p>
            </div>
          </div>
          <Formats compact />
        </div>
      </section>

      {/* Sector focus */}
      <section className="section section--tint" id="sectors" aria-labelledby="sectors-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Sector focus
              </p>
              <h2 className="reveal" id="sectors-title">
                Six sectors. One test: what does the regulator hold?
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                The firm works where ownership changes are supervised: licensed, capital-constrained
                and continuity-critical businesses. In each sector, the transaction is won or lost on
                the consents, contracts and continuity that the regulator and counterparties can see.
              </p>
            </div>
          </div>
          <div className="sector-cards">
            {SECTORS.map(([num, name, line, img]) => (
              <article className="sector-card reveal" key={num}>
                <div className="sector-card-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="" width={1120} height={840} loading="lazy" />
                </div>
                <div className="sector-card-body">
                  <span className="sector-card-num">{num}</span>
                  <h3>{name}</h3>
                  <p>{line}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="process-more reveal">
            <Link href="/sectors">Each sector, with the transaction types and regulatory notes it carries.</Link>
          </p>
        </div>
      </section>

      {/* Signature asset: Capital Threshold Monitor */}
      <section className="section" id="capital-threshold-monitor" aria-labelledby="monitor-title">
        <div className="container">
          <div className="grid monitor-grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Signature asset
              </p>
              <h2 className="reveal" id="monitor-title">
                The Capital Threshold Monitor.
              </h2>
              <p className="reveal monitor-lede">
                A standing read on the clocks that decide balance-sheet strategy for licensed
                institutions: minimum capital schedules, notification windows, consent sequencing, and
                the options each deadline forces.
              </p>
              <p className="reveal">
                Raise, combine, divest, restructure: decided early, in that order. Delivered quarterly
                as a board pack — two pages, one chart, one decision list. Built around the licence
                classes the firm tracks: banks, mortgage finance companies, microfinance institutions,
                insurers and pension schemes.
              </p>
              <p className="process-more reveal">
                <Link href="/capital-thresholds">See what is on the clock now.</Link>
              </p>
            </div>
            <div className="col-body reveal">
              <CapitalChart compact />
            </div>
          </div>
        </div>
      </section>

      {/* Latest insights */}
      <section className="section section--tint" id="insights" aria-labelledby="home-insights-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Insights and research
              </p>
              <h2 className="reveal" id="home-insights-title">
                Read the argument before you make the decision.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                Market briefings, board playbooks and research papers on the questions that reach the
                boardroom: what to sell for, how to run a process, how to value a company, how to
                clear a cross-border deal.
              </p>
              <p>
                No hype. No client claims. Just the reasoning, with sources.
              </p>
            </div>
          </div>
          <div className="research-grid">
            {newest.map((a) => (
              <ResearchCard key={a.slug} article={a} path={"/research/" + a.slug} />
            ))}
          </div>
          <p className="process-more reveal">
            <Link href="/insights">Browse all briefings, playbooks and research papers →</Link>
          </p>
        </div>
      </section>

      {/* Questions and answers */}
      <Faq items={HOME_FAQS} />

      {/* Related pages */}
      <section className="section section--tight" id="related" aria-labelledby="related-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Continue
              </p>
              <h2 className="reveal" id="related-title">
                More on how the firm runs M&amp;A.
              </h2>
            </div>
            <nav className="col-body reveal" aria-label="Related pages">
              <ul className="related-list">
                {RELATED.map(([href, label, line]) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      <CtaBand
        title="Start with a confidential board diagnostic."
        body="A working session with the board or its committee: where the clocks stand, which options remain open, and what the next quarter should decide. NDA first. No documents required."
      />
    </>
  );
}
