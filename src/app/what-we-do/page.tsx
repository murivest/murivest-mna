import type { Metadata } from "next";
import PageHero from "../../components/page-hero";
import Formats from "../../components/formats";
import CtaBand from "../../components/cta-band";
import { buildMetadata, SERVICE_SCHEMA } from "../../lib/seo";
import { JsonLd } from "../../components/jsonld";
import { CTA } from "../../lib/site";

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
}

const CAPABILITIES: Capability[] = [
  {
    id: "sell-side-and-buy-side-ma",
    num: "01",
    name: "Sell-side and buy-side M&A",
    lede: "Control transactions, run from first contact to completion on either side of the table.",
    when: "A board is preparing to sell, acquire or merge — quietly, against a clock, or both.",
    run: "Preparation, buyer or target process under NDA, negotiation, regulatory sequencing, completion. One senior team; a documented process the board can audit.",
    receives:
      "A process letter, a working calendar, negotiation logs and a completion plan — with the decisions reserved to the board.",
  },
  {
    id: "buy-outs",
    num: "02",
    name: "Buy-outs (MBO / LBO)",
    lede: "Management and investor buy-outs where control, debt and incentives must land together.",
    when: "A management team or investor group is buying control — and needs an execution partner that does not raise or place the capital itself.",
    run: "Structure and timetable, diligence coordination, negotiation of price and protections, completion mechanics.",
    receives: "A structure that survives diligence, a negotiation record, and completion without last-minute renegotiation.",
  },
  {
    id: "divestitures-and-spin-offs",
    num: "03",
    name: "Divestitures and spin-offs",
    lede: "Non-core units separated cleanly — by sale, spin-off or carve-out.",
    when: "A unit no longer fits, and its employees, customers and regulators need an orderly exit.",
    run: "Carve-out boundaries, separation plan, buyer process under confidentiality, negotiation and completion.",
    receives: "An exit that strengthens the core: a clean perimeter, a defensible price, continuity for the people who stay.",
  },
  {
    id: "joint-ventures",
    num: "04",
    name: "Joint ventures",
    lede: "JVs structured before the signature — governance, deadlock and exits drafted for the relationship, not the announcement.",
    when: "Two parties bring assets a regulator licences and supervises, and neither can or should buy the other.",
    run: "Structure choice, contribution boundaries, governance and deadlock machinery, exit paths, licence sequencing.",
    receives: "A venture agreement built to be operated, not celebrated — and a clearance path the regulator has seen before.",
  },
  {
    id: "public-private-partnerships",
    num: "05",
    name: "Public-private partnerships",
    lede: "PPPs where public purpose, private capital and regulatory supervision must align.",
    when: "A public authority and a private partner share an asset or service under concession, licence or long-term contract.",
    run: "Deal architecture, risk allocation, procurement sequencing, stakeholder process, negotiation to signature.",
    receives: "A structure that survives procurement, audit and the political calendar.",
  },
  {
    id: "transaction-support",
    num: "06",
    name: "Transaction support",
    lede: "A second senior team inside an existing process — valuation tension, negotiation leverage, sequencing.",
    when: "A board, lender or counsel is already running a transaction and needs the process held against a counterparty's clock.",
    run: "Targeted review of the process, the numbers and the terms; negotiation support; sequencing memos for the filings ahead.",
    receives: "A short, decisive memo: where the process is exposed, and what to change before the next step.",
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

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero
        kicker="What we do"
        title="Six mandate formats. One standard of execution."
        intro="Every mandate below runs on the same six-step process, the same confidentiality discipline, and the same rule: one client, one side, one senior team. Descriptions state what the firm holds — not outcomes it promises."
        img="/images/hero-services.webp"
        alt="Transaction documents and reading glasses on a dark timber table"
        ctas={[{ label: "Request a confidential board diagnostic", href: CTA.href }]}
      />

      {CAPABILITIES.map((c) => (
        <section className="section service-section" id={c.id} key={c.id}>
          <div className="container">
            <div className="grid capability-split">
              <div className="capability-head">
                <p className="num">{c.num}</p>
                <h2>{c.name}</h2>
                <p className="capability-lede">{c.lede}</p>
              </div>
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
                <span aria-hidden="true">—</span> Representative formats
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
                <span aria-hidden="true">—</span> Scope
              </p>
              <h2 className="reveal">What the firm does, does not do, and how specialists fit.</h2>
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

      <CtaBand
        title="Put a mandate format in front of a partner."
        body="A confidential diagnostic covers where the clocks stand, which options remain open, and what the next quarter should decide. NDA first. No documents required."
      />
      <JsonLd data={SERVICE_SCHEMA} />
    </>
  );
}
