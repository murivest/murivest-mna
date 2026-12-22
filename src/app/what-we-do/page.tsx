import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/page-hero";
import Formats from "../../components/formats";
import CtaBand from "../../components/cta-band";
import { JsonLd } from "../../components/jsonld";
import { buildMetadata, SERVICE_SCHEMA } from "../../lib/seo";
import { pageGraph } from "../../lib/schema";
import { CTA, CTA_NDA } from "../../lib/site";

export const metadata: Metadata = buildMetadata({
  path: "/what-we-do",
  title: "What We Do — M&A Execution Services | Murivest M&A Co. Ltd",
  description:
    "Sell-side and buy-side M&A execution, buy-outs, divestitures and spin-offs, joint venture structuring, PPPs and transaction support — one senior team, NDA-first, conflict-free.",
});

interface Capability {
  id: string;
  num: string;
  name: string;
  lede: string;
  when: string;
  run: string;
  receives: string;
  questions: string[];
}

const CAPABILITIES: Capability[] = [
  {
    id: "sell-side-and-buy-side-ma",
    num: "01",
    name: "Sell-side and buy-side M&A",
    lede: "Control transactions, run from first contact to completion on either side of the table.",
    when: "A board is preparing to sell, acquire or merge — quietly, against a clock, or both. Often there is a reason the process cannot wait: a founder transition, a strategic gap, a competitor moving first.",
    run: "Preparation, buyer or target process under NDA, negotiation, regulatory sequencing, completion. One senior team; a documented process the board can audit and a calendar with the regulator's dates fixed first.",
    receives:
      "A process letter, a working calendar, negotiation logs and a completion plan — with the decisions reserved to the board and every step traceable to a gate.",
    questions: ["What is the company worth to the right buyer?", "Who should we approach, and in what order?", "Which conditions will we accept — and which will we walk away from?"],
  },
  {
    id: "buy-outs",
    num: "02",
    name: "Buy-outs (MBO / LBO)",
    lede: "Management and investor buy-outs where control, debt and incentives must land together.",
    when: "A management team or investor group is buying control — and needs an execution partner that does not raise or place the capital itself. The financing is arranged by the client's finance team and its advisers; the process is ours to hold.",
    run: "Structure and timetable, diligence coordination, negotiation of price and protections, completion mechanics. We work alongside the financing parties and keep the fee independent of their product.",
    receives: "A structure that survives diligence, a negotiation record, and completion without last-minute renegotiation.",
    questions: ["Can the business carry the debt in a downside case?", "What does management own after the buy-out?", "Which covenants give the company room to operate?"],
  },
  {
    id: "divestitures-and-spin-offs",
    num: "03",
    name: "Divestitures and spin-offs",
    lede: "Non-core units separated cleanly — by sale, spin-off or carve-out.",
    when: "A unit no longer fits, and its employees, customers and regulators need an orderly exit. The unit may be profitable and still be wrong for the group; the decision is about capital and focus, not failure.",
    run: "Carve-out boundaries, separation plan, buyer process under confidentiality, negotiation and completion. Shared services, IT, property and transition arrangements are priced and documented before signing.",
    receives: "An exit that strengthens the core: a clean perimeter, a defensible price, continuity for the people who stay, and a transition plan the buyer can actually operate.",
    questions: ["What exactly is being sold — and what stays behind?", "Who provides shared services after day one, and for how long?", "Which consents could delay the separation?"],
  },
  {
    id: "joint-ventures",
    num: "04",
    name: "Joint ventures",
    lede: "JVs structured before the signature — governance, deadlock and exits drafted for the relationship, not the announcement.",
    when: "Two parties bring assets a regulator licences and supervises, and neither can or should buy the other. The venture must work for a decade, not for a press release.",
    run: "Structure choice, contribution boundaries, governance and deadlock machinery, exit paths, licence sequencing. We write the difficult clauses while the relationship is still easy.",
    receives: "A venture agreement built to be operated, not celebrated — and a clearance path the regulator has seen before.",
    questions: ["Who decides when the partners disagree?", "How does one partner exit, and at what price?", "What happens if the regulator imposes conditions?"],
  },
  {
    id: "public-private-partnerships",
    num: "05",
    name: "Public-private partnerships",
    lede: "PPPs where public purpose, private capital and regulatory supervision must align.",
    when: "A public authority and a private partner share an asset or service under concession, licence or long-term contract. The timetable includes a political calendar and an audit trail as well as a commercial one.",
    run: "Deal architecture, risk allocation, procurement sequencing, stakeholder process, negotiation to signature. The bankability of the structure is tested against the procurement rules from the start.",
    receives: "A structure that survives procurement, audit and the political calendar.",
    questions: ["Which risks can the private partner actually manage?", "What does the public authority need to defend the deal?", "How are tariffs, service levels and termination priced?"],
  },
  {
    id: "transaction-support",
    num: "06",
    name: "Transaction support",
    lede: "A second senior team inside an existing process — valuation tension, negotiation leverage, sequencing.",
    when: "A board, lender or counsel is already running a transaction and needs the process held against a counterparty's clock. You may not need a new adviser; you may need a sharper second opinion.",
    run: "Targeted review of the process, the numbers and the terms; negotiation support; sequencing memos for the filings ahead.",
    receives: "A short, decisive memo: where the process is exposed, and what to change before the next step.",
    questions: ["Where is the process leaking value?", "Which term will the board regret in twelve months?", "What should happen before the next call?"],
  },
];

const SCOPE: Array<[string, string]> = [
  [
    "What the firm does",
    "M&A and transaction services: sell-side and buy-side execution, buy-outs, divestitures and spin-offs, joint ventures, public-private partnerships, transaction support.",
  ],
  [
    "What the firm does not do",
    "No legal advice, no tax advice, no audit, no financing advice. The firm does not raise capital, place equity or invest.",
  ],
  [
    "How specialists fit",
    "The firm works alongside counsel, auditors, tax and financing specialists — it holds the process, not the professions. Their advice is theirs; the record shows whose signature covers what.",
  ],
  [
    "How fees are set",
    "Mandate-based: agreed scope, agreed fee, agreed timetable, in writing before work begins. The fee is an execution fee and is not set by anyone who funds the transaction.",
  ],
];

const FAQS = [
  {
    q: "What does Murivest M&A Co. Ltd do?",
    a: "Murivest M&A Co. Ltd is an independent M&A boutique that runs control transactions on the sell-side and the buy-side, including buy-outs, divestitures and spin-offs, joint ventures, public-private partnerships and transaction support.",
  },
  {
    q: "Does Murivest raise capital or provide financing?",
    a: "No. The firm does not raise capital, place equity or invest, and it does not provide legal, tax, audit or financing advice. It coordinates those specialists and keeps its fee independent of any financing party.",
  },
  {
    q: "Which mandate format fits an unsolicited approach?",
    a: "An unsolicited approach usually starts with a confidential diagnostic and a valuation range, followed by a sell-side process if the board decides to test the market. The firm can also advise on whether to respond, decline or prepare.",
  },
  {
    q: "How does a first conversation work?",
    a: "A partner speaks with the board or its representative for thirty minutes under NDA discipline. No documents are required. If there is a mandate to discuss, scope, fee and timetable are agreed in writing before work begins.",
  },
];

export default function WhatWeDoPage() {
  const graph = pageGraph({
    path: "/what-we-do",
    name: "What We Do — M&A Execution Services | Murivest M&A Co. Ltd",
    description:
      "Sell-side and buy-side M&A execution, buy-outs, divestitures and spin-offs, joint venture structuring, PPPs and transaction support.",
    type: "WebPage",
    trail: [["What We Do", "/what-we-do"]],
    faqs: FAQS,
    withServices: true,
  });

  return (
    <>
      <JsonLd data={graph} />
      <PageHero
        kicker="What we do"
        title="Six mandate formats. One standard of execution."
        intro="Every mandate below runs on the same six-step process, the same confidentiality discipline and the same rule: one client, one side, one senior team. Descriptions state what the firm holds — not outcomes it promises."
        img="/images/hero-services.webp"
        alt="Transaction documents and reading glasses on a dark timber table"
        meta={["One client · one side", "Senior-led throughout", "NDA before substance"]}
        ctas={[
          { label: "Request a confidential board diagnostic", href: CTA.href },
          { label: "See how a mandate runs", href: "/process", ghost: true },
        ]}
      />

      <section className="section section--tint">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Start here
              </p>
              <h2 className="reveal">Most boards arrive with a clock, not a label.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                Nobody calls and asks for “a mandate format”. They call because a decision cannot be
                delayed: a founder wants to exit within eighteen months, a competitor has made an
                approach, a capital threshold is rising, or a non-core unit is absorbing management
                time.
              </p>
              <p>
                The formats below are how we organise the work. The first step is always the same:
                understand the clock, the options and the risk before the board commits to a route.
              </p>
            </div>
          </div>
          <ol className="triage-list">
            <li className="reveal"><span>01</span><strong>What must happen by a date we do not control?</strong><p>Regulator, shareholder, lender or market — name the clock and the consequence of missing it.</p></li>
            <li className="reveal"><span>02</span><strong>What options remain open?</strong><p>Raise, combine, sell, buy, restructure, partner or wait. Each has a cost and a deadline.</p></li>
            <li className="reveal"><span>03</span><strong>What will the board not accept?</strong><p>Price, people, legacy, control, timing. Red lines agreed early protect the process later.</p></li>
          </ol>
        </div>
      </section>

      {CAPABILITIES.map((c) => (
        <section className="section service-section" id={c.id} key={c.id} aria-labelledby={`${c.id}-title`}>
          <div className="container">
            <div className="grid capability-split">
              <div className="capability-head">
                <p className="num">{c.num}</p>
                <h2 id={`${c.id}-title`}>{c.name}</h2>
                <p className="capability-lede">{c.lede}</p>
              </div>
              <div className="capability-body">
                <dl className="capability-facts">
                  <div className="fact-row">
                    <dt>When it applies</dt>
                    <dd>{c.when}</dd>
                  </div>
                  <div className="fact-row">
                    <dt>How we run it</dt>
                    <dd>{c.run}</dd>
                  </div>
                  <div className="fact-row">
                    <dt>What the board receives</dt>
                    <dd>{c.receives}</dd>
                  </div>
                </dl>
                <ul className="capability-questions">
                  {c.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Representative mandate formats */}
      <section className="section section--tint">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Representative formats
              </p>
              <h2 className="reveal">How the formats tend to arrive.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                Boards rarely arrive with a label attached. They arrive with a clock, a threshold, a
                counterparty or a unit that no longer fits. These four formats cover most of the ways
                that presents.
              </p>
            </div>
          </div>
          <Formats />
        </div>
      </section>

      {/* Scope */}
      <section className="section">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Scope
              </p>
              <h2 className="reveal">What the firm does, does not do, and how specialists fit.</h2>
            </div>
            <div className="col-body reveal">
              <p>
                A board deserves to know exactly where our remit ends. Stating the limits is not a
                disclaimer; it is how a mandate stays clean and how accountability stays clear.
              </p>
            </div>
          </div>
          <dl className="facts">
            {SCOPE.map(([name, line]) => (
              <div className="fact" key={name}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--tint" id="faq" aria-labelledby="wwd-faq-title">
        <div className="container">
          <div className="grid">
            <div className="col-main">
              <p className="sec-kicker sec-kicker--bronze reveal">
                <span className="kicker-rule kicker-rule--bronze" aria-hidden="true" /> Questions and answers
              </p>
              <h2 className="reveal" id="wwd-faq-title">Questions boards ask first.</h2>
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
              <p className="process-more reveal">
                <Link href="/confidentiality">Read the confidentiality, conflicts and scope rules →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Put a mandate format in front of a partner."
        body="A confidential diagnostic covers where the clocks stand, which options remain open, and what the next quarter should decide. NDA first. No documents required."
      />
      <JsonLd data={SERVICE_SCHEMA} />
    </>
  );
}
