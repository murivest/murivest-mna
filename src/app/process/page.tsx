import type { Metadata } from "next";
import PageHero from "../../components/page-hero";
import { ProcessDetail } from "../../components/process";
import CtaBand from "../../components/cta-band";
import { JsonLd } from "../../components/jsonld";
import { buildMetadata } from "../../lib/seo";
import { pageGraph } from "../../lib/schema";
import { CTA, CTA_NDA } from "../../lib/site";

export const metadata: Metadata = buildMetadata({
  path: "/process",
  title: "Process — How We Run a Mandate | Murivest M&A Co. Ltd",
  description:
    "Six steps, board-controlled: Diagnose, Position, Match, Negotiate, Clear, Close. Each with a decision gate, a deliverable and a record the board can inspect.",
});

const DISCIPLINE: Array<[string, string, string]> = [
  [
    "01",
    "Regulatory dates first",
    "Filings, consents and notifications are scheduled before marketing starts, so the process never has to unwind. The regulator's calendar outranks the board's diary.",
  ],
  [
    "02",
    "Exclusivity is earned",
    "Counterparties get exclusivity only after the board has selected them — never before. Competitive tension is built in Position and spent in Negotiate.",
  ],
  [
    "03",
    "Every step ends in a decision",
    "Nothing advances on the firm's own momentum. Each gate has a named decision, a paper and a record, so the board is never asked to ratify a surprise.",
  ],
];

const DRIFT: Array<[string, string]> = [
  [
    "The leak",
    "A data room opened too early or a buyer list shared too widely. Staff read the news before the board has decided. Customers ask questions the company cannot answer.",
  ],
  [
    "The surprise filing",
    "A licence consent or merger notification discovered after the buyer has been selected. The timetable slips by months, the buyer reprices, and the board loses its alternative.",
  ],
  [
    "The single bidder",
    "One buyer, no real deadline and a term sheet that arrives with conditions attached. The seller is no longer negotiating; it is accepting.",
  ],
  [
    "The handover gap",
    "The adviser who pitched is not the team that runs the file. Memory leaves with them, and the board repeats its decisions to a new face.",
  ],
];

const FAQS = [
  {
    q: "How long does a mandate take?",
    a: "A well-prepared private transaction often takes six to twelve months from diagnostic to completion. Cross-border or regulated deals with long approval timelines can take longer. The calendar is built around regulatory dates first.",
  },
  {
    q: "Who makes the decisions?",
    a: "The board or its delegated committee makes every gate decision: scope, position, counterparty, terms, signing and completion. Murivest prepares the analysis and holds the process between gates.",
  },
  {
    q: "What does the board receive?",
    a: "A diagnostic memo, process letter, working calendar, negotiation log, clearance ledger, conditions register and completion record. The record is written as the work happens, not reconstructed later.",
  },
  {
    q: "Does the firm use AI or automation in a mandate?",
    a: "Tools may speed up document review and research, but decisions and advice remain with the senior team. The board should know who is accountable for every recommendation — and that does not change.",
  },
];

export default function ProcessPage() {
  const graph = pageGraph({
    path: "/process",
    name: "Process — How We Run a Mandate | Murivest M&A Co. Ltd",
    description:
      "Six steps, board-controlled: Diagnose, Position, Match, Negotiate, Clear, Close. Each with a decision gate, a deliverable and a record.",
    type: "WebPage",
    trail: [["Process", "/process"]],
    faqs: FAQS,
    howTo: true,
  });

  return (
    <>
      <JsonLd data={graph} />
      <PageHero
        kicker="Process"
        title="How we run a mandate."
        intro="Six steps, in order, each with an objective, an information set, a decision gate and a deliverable. The board makes every gate decision; the firm holds the process between them. The record is written as the work happens, not reconstructed afterwards."
        img="/images/hero-approach.webp"
        alt="Two fountain pens and a signed agreement on a dark marble table"
        meta={["Six decision gates", "Documented as it runs", "Board keeps the decisions"]}
        ctas={[
          { label: "Request a confidential board diagnostic", href: CTA.href },
          { label: "Speak with a partner under NDA", href: CTA_NDA.href, ghost: true },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> The discipline
              </p>
              <h2 className="reveal">Three rules hold the whole sequence.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                First, the regulatory dates are fixed before the commercial calendar. Second,
                exclusivity is earned. Third, every step ends in a board decision. The rules are
                simple; keeping them under pressure is the work.
              </p>
              <p>
                The firm holds the process. The board holds the outcome. The steps below show where
                one ends and the other begins.
              </p>
            </div>
          </div>
          <div className="rule-grid">
            {DISCIPLINE.map(([num, name, line]) => (
              <article className="rule-card reveal" key={num}>
                <p className="num">{num}</p>
                <h3>{name}</h3>
                <p>{line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" id="process-detail" aria-labelledby="steps-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> The six steps
              </p>
              <h2 className="reveal" id="steps-title">From diagnosis to completion, with a gate at every turn.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                Each step below is written the way a board memo is written: what the step is for, what
                it requires, what the board decides, what the board receives, and who must be
                involved. Read it against your own calendar before you commit.
              </p>
            </div>
          </div>
          <ProcessDetail />
        </div>
      </section>

      <section className="section" aria-labelledby="drift-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Why process matters
              </p>
              <h2 className="reveal" id="drift-title">What happens when a process drifts.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                None of these failures is dramatic on the day it happens. Each one shows up later, in
                price, delay or a loss of options. A held process is cheaper than an expensive repair.
              </p>
            </div>
          </div>
          <dl className="facts">
            {DRIFT.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--tint" id="faq" aria-labelledby="process-faq-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Questions and answers
              </p>
              <h2 className="reveal" id="process-faq-title">Questions boards ask about the process.</h2>
            </div>
            <div className="col-body">
              <div className="faq">
                {FAQS.map((f) => (
                  <div className="faq-item reveal" key={f.q}>
                    <h3>{f.q}</h3>
                    <p>{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Walk the process against your own clock."
        body="A confidential diagnostic maps the six steps onto the deadlines your board is facing: which gate decisions are live now, and what the next quarter should decide."
        primaryLabel={CTA.full}
        primaryHref={CTA.href}
      />
    </>
  );
}
