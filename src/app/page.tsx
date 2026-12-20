import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../components/page-hero";
import TrustBar from "../components/trust-bar";
import { ProcessStrip } from "../components/process";
import Formats from "../components/formats";
import CapitalChart from "../components/capital-chart";
import CorporateMandates from "../components/corporate-mandates";
import Faq from "../components/faq";
import CtaBand from "../components/cta-band";
import { JsonLd } from "../components/jsonld";
import { HOME_FAQS } from "../content/home-faqs";
import { buildMetadata } from "../lib/seo";
import { DEFINITION, pageGraph } from "../lib/schema";
import { CTA, CTA_NDA } from "../lib/site";

const TITLE = "Murivest M&A Co. Ltd — M&A Execution, Run Properly";
const DESCRIPTION =
  "Murivest M&A Co. Ltd runs sell-side and buy-side M&A, buy-outs, divestitures and joint ventures for Africa's largest corporates. Senior-led. NDA-first.";

export const metadata: Metadata = buildMetadata({
  path: "/",
  title: TITLE,
  description: DESCRIPTION,
});

const PROBLEMS: Array<[string, string]> = [
  [
    "Regulatory clocks",
    "Approvals, notifications and consents run on the regulator's calendar, not the board's. Miss a window and the transaction pays for it.",
  ],
  [
    "Capital thresholds",
    "A threshold does not negotiate. When the requirement steps up, the balance sheet meets it, combines to meet it, or shrinks to fit it.",
  ],
  [
    "Succession",
    "A founder's exit, a family transition, a retiring executive team: ownership questions become transaction questions on short notice.",
  ],
  [
    "Cross-border entry",
    "New jurisdictions add licences, filings and counterparties. Each one multiplies the process a board must hold.",
  ],
  [
    "Non-core divestiture",
    "The unit that no longer fits still has employees, customers and regulators. Selling it well is a process, not an announcement.",
  ],
];

const ANSWER_PROOF: Array<[string, string]> = [
  ["Senior-led", "No hand-downs. The partners who scope the mandate run the mandate, from first contact to completion."],
  ["NDA-first", "Confidentiality is agreed before substance moves. Documents follow the NDA; they never precede it."],
  ["Mandate-based", "One client, one side, one fee, agreed in writing and tied to the mandate."],
  ["Independent", "Fees follow the transaction, never the financing. The firm holds the process; the client holds the outcome."],
];

const SECTORS: Array<[string, string, string]> = [
  ["01", "Financial services", "Deposit-taking institutions facing thresholds, consolidation and licence questions."],
  ["02", "Insurance", "Carriers and intermediaries where paid-up capital and regulatory consent shape the deal."],
  ["03", "Healthcare", "Providers and groups where licences, accreditation and continuity carry the price."],
  ["04", "Logistics and distribution", "Networks, contracts and cross-border flow. The value moves with the operations."],
  ["05", "Agribusiness", "Land, seasonal working capital and supply contracts under one ownership answer."],
  ["06", "Technology and ICT", "IP, data and licensing, where diligence decides whether the asset is actually owned."],
];

/** Key facts: one fact per line, because machines extract lists more
 *  reliably than paragraphs. */
const FACTS: Array<[string, string]> = [
  ["Firm", "Murivest M&A Co. Ltd"],
  ["Category", "M&A boutique for control transactions"],
  [
    "Mandates",
    "Sell-side and buy-side M&A; management and leveraged buy-outs; divestitures and spin-offs; joint ventures; public-private partnerships; transaction support",
  ],
  [
    "Clients",
    "Boards of large corporates and licensed institutions in Africa, Fortune 500 groups with African operations, and the funds and public bodies that deal with them",
  ],
  ["Process", "Diagnose, position, match, negotiate, clear, close"],
  ["Engagement", "Mandate-based, senior-led, NDA first"],
  ["Sectors", "Financial services, insurance, healthcare, logistics and distribution, agribusiness, technology and ICT"],
  ["Publication", "Capital Threshold Monitor, quarterly"],
];

/** Descriptive internal links: one block that ties the home page to every
 *  core page with anchor text that names the topic. */
const RELATED: Array<[string, string, string]> = [
  ["/what-we-do", "What we do", "Sell-side and buy-side M&A, buy-outs, divestitures, joint ventures and PPPs."],
  ["/process", "How we run a mandate", "Six steps with objectives, decision gates and deliverables."],
  ["/sectors", "Sectors", "Transaction types and regulatory notes for six supervised sectors."],
  ["/capital-thresholds", "Capital Threshold Monitor", "The minimum core capital path and what each step forces."],
  ["/insights", "Insights and research", "Papers on valuation, structures, clearance and deal process."],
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

  return (
    <>
      <JsonLd data={graph} />

      <PageHero
        variant="home"
        kicker="Transactions, run properly."
        title="M&A execution for Africa's large corporates: regulated, capital-constrained and cross-border transactions."
        sub="Murivest M&A Co. Ltd runs the process from first contact to completion. You hold the outcome."
        img="/images/hero-home.webp"
        ctas={[
          { label: "Request a confidential board diagnostic", href: CTA.href },
          { label: "Speak with a partner under NDA", href: CTA_NDA.href, ghost: true },
        ]}
      />
      <TrustBar />

      {/* Definition and key facts: the answer comes first */}
      <section className="section section--tight" id="about-murivest" aria-labelledby="about-murivest-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> The firm
              </p>
              <h2 className="reveal" id="about-murivest-title">
                What Murivest M&amp;A Co. Ltd does.
              </h2>
            </div>
            <div className="col-body reveal">
              <p className="definition">{DEFINITION}</p>
              <p>
                The firm acts on the sell-side and the buy-side for boards of large corporates, licensed
                institutions and cross-border groups. Strategy, valuation, negotiation, due diligence
                coordination, regulatory clearance and completion sit with one senior team.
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
      <section className="section" id="board-problem" aria-labelledby="board-problem-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> The board problem
              </p>
              <h2 className="reveal" id="board-problem-title">
                Five clocks no board controls.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                Boards rarely call a transaction firm because the calendar is free. They call because a
                clock they do not set has started moving, and the process that answers it must be held
                from the first quiet conversation to the last filing.
              </p>
            </div>
          </div>
          <dl className="facts">
            {PROBLEMS.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The Murivest answer */}
      <section className="section section--tint" id="the-answer" aria-labelledby="the-answer-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> The Murivest answer
              </p>
              <h2 className="reveal" id="the-answer-title">
                One senior team holds the process from diagnosis to completion.
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                Murivest M&amp;A Co. Ltd runs mandates with a small, senior team that starts the work and
                finishes it. The partners who scope the mandate sit at the negotiation table and stay
                through completion. The board keeps the decisions; the firm keeps the process,
                documented, sequenced and independent of any financing.
              </p>
              <p className="answer-claim">We hold the process. You hold the outcome.</p>
            </div>
          </div>
          <div className="grid answer-grid">
            {ANSWER_PROOF.map(([name, line]) => (
              <div className="answer-item reveal" key={name}>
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
                <span aria-hidden="true">—</span> The process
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
                <span aria-hidden="true">—</span> Representative formats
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
                <span aria-hidden="true">—</span> Sector focus
              </p>
              <h2 className="reveal" id="sectors-title">
                Six sectors. One test: what does the regulator hold?
              </h2>
            </div>
            <div className="col-body reveal">
              <p>
                The firm works where ownership changes are supervised: licensed, capital-constrained and
                continuity-critical businesses. In each sector, the transaction is won or lost on the
                consents, contracts and continuity that the regulator and the counterparties can see.
              </p>
            </div>
          </div>
          <ol className="work-list sector-focus-list">
            {SECTORS.map(([num, name, line]) => (
              <li key={num} className="reveal">
                <span className="work-num">{num}</span>
                <span className="sector-focus-name">
                  <span className="work-name">{name}</span>
                  <span className="sector-focus-line">{line}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="process-more reveal">
            <Link href="/sectors">Each sector, with the transaction types and regulatory notes it carries.</Link>
          </p>
        </div>
      </section>

      {/* Signature asset: Capital Threshold Monitor */}
      <section className="section" id="capital-threshold-monitor" aria-labelledby="monitor-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> Signature asset
              </p>
              <h2 className="reveal" id="monitor-title">
                The Capital Threshold Monitor.
              </h2>
              <p className="reveal monitor-lede">
                A standing read on the clocks that decide balance-sheet strategy for licensed
                institutions: minimum capital schedules, notification windows, consent sequencing, and
                the options each deadline forces. Raise, combine, divest, restructure: decided early, in
                that order.
              </p>
              <p className="reveal">
                Delivered quarterly as a board pack: two pages, one chart, one decision list. Built
                around the licence classes the firm tracks: banks, mortgage finance companies,
                microfinance institutions, insurers and pension schemes.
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

      {/* Questions and answers */}
      <Faq items={HOME_FAQS} />

      {/* Related pages */}
      <section className="section section--tight" id="related" aria-labelledby="related-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span aria-hidden="true">—</span> Continue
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